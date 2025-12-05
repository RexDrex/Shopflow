import { useState, useEffect, useCallback } from 'react';

interface ServiceWorkerState {
  isReady: boolean;
  isUpdating: boolean;
  hasUpdate: boolean;
  registration: ServiceWorkerRegistration | null;
  updateServiceWorker: () => void;
}

export function useServiceWorker(): ServiceWorkerState {
  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [hasUpdate, setHasUpdate] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) {
      return;
    }

    const registerSW = async () => {
      try {
        const reg = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
        });

        setRegistration(reg);
        setIsReady(true);

        // Check for updates
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              setHasUpdate(true);
            }
          });
        });

        // Handle controller change (new SW activated)
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (isUpdating) {
            window.location.reload();
          }
        });

        // Check for updates periodically
        setInterval(() => {
          reg.update();
        }, 60 * 60 * 1000); // Every hour

      } catch (error) {
        console.error('Service worker registration failed:', error);
      }
    };

    registerSW();
  }, [isUpdating]);

  const updateServiceWorker = useCallback(() => {
    if (!registration?.waiting) return;

    setIsUpdating(true);
    registration.waiting.postMessage({ type: 'SKIP_WAITING' });
  }, [registration]);

  return {
    isReady,
    isUpdating,
    hasUpdate,
    registration,
    updateServiceWorker,
  };
}
