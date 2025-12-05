import React, { Suspense } from 'react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useServiceWorker } from '@/hooks/useServiceWorker';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { OfflineBanner } from './OfflineBanner';
import { InstallPrompt } from './InstallPrompt';
import { UpdatePrompt } from './UpdatePrompt';
import { CartDrawer } from './CartDrawer';
import { ContentSkeleton } from './ContentSkeleton';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { isOnline, wasOffline } = useNetworkStatus();
  const { canInstall, installPrompt, dismissPrompt } = usePWAInstall();
  const { hasUpdate, updateServiceWorker } = useServiceWorker();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <Header />

      {/* Offline Banner */}
      {!isOnline && <OfflineBanner />}

      {/* Online again notification */}
      {wasOffline && isOnline && (
        <div className="bg-success/10 border-b border-success/20 px-4 py-2 animate-slide-in-top">
          <p className="text-sm text-success text-center font-medium">
            You're back online! Syncing your data...
          </p>
        </div>
      )}

      {/* Main Content */}
      <Suspense fallback={<ContentSkeleton />}>
        <main className="flex-1 pb-20 md:pb-6">
          {children}
        </main>
      </Suspense>

      {/* Bottom Navigation (Mobile) */}
      <BottomNav />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Install Prompt */}
      {canInstall && (
        <InstallPrompt onInstall={installPrompt} onDismiss={dismissPrompt} />
      )}

      {/* Update Prompt */}
      {hasUpdate && <UpdatePrompt onUpdate={updateServiceWorker} />}
    </div>
  );
}
