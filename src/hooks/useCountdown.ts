import { useState, useEffect } from 'react';

interface CountdownTime {
  hours: number;
  minutes: number;
  seconds: number;
  isExpired: boolean;
}

export function useCountdown(targetHours: number = 24): CountdownTime {
  const [endTime] = useState(() => {
    // Get or create end time from localStorage for persistence
    const stored = localStorage.getItem('shopflow-deal-end');
    if (stored) {
      const storedTime = parseInt(stored, 10);
      if (storedTime > Date.now()) {
        return storedTime;
      }
    }
    // Set new end time
    const newEndTime = Date.now() + targetHours * 60 * 60 * 1000;
    localStorage.setItem('shopflow-deal-end', newEndTime.toString());
    return newEndTime;
  });

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(() => calculateTimeLeft(endTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(endTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  return timeLeft;
}

function calculateTimeLeft(endTime: number): CountdownTime {
  const difference = endTime - Date.now();

  if (difference <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, isExpired: true };
  }

  const hours = Math.floor(difference / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { hours, minutes, seconds, isExpired: false };
}
