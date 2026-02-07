'use client';

import { useState, useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number; } | null>(null);

  useEffect(() => {
    const releaseDate = new Date('2026-03-10T15:00:00').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = releaseDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  if (timeLeft === null) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-card/50 p-4 md:p-8 rounded-lg shadow-lg backdrop-blur-sm border border-border">
            <Skeleton className="h-10 md:h-20 w-full mb-2 bg-muted-foreground/20" />
            <Skeleton className="h-4 md:h-6 w-1/2 mx-auto bg-muted-foreground/20" />
          </div>
        ))}
      </div>
    );
  }

  if (Object.values(timeLeft).every(v => v === 0)) {
    return (
       <div className="text-center font-headline text-4xl md:text-6xl text-accent animate-pulse">
         RELEASED!
       </div>
    );
  }

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
      {timeUnits.map((unit) => (
        <div key={unit.label} className="bg-card/50 p-4 md:p-8 rounded-lg shadow-lg backdrop-blur-sm border border-border">
          <div className="font-headline text-4xl md:text-7xl font-bold text-accent">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-sm md:text-lg font-medium text-muted-foreground uppercase tracking-widest">
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
}
