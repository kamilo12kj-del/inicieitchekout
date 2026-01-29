
'use client';
import { useState, useEffect } from 'react';

const CountdownTimer = ({
  initialHours = 1,
  initialMinutes = 15,
  initialSeconds = 34,
  compact = false,
  className
}: {
  initialHours?: number;
  initialMinutes?: number;
  initialSeconds?: number;
  compact?: boolean;
  className?: string;
}) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: initialHours,
    minutes: initialMinutes,
    seconds: initialSeconds,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          return { ...prev, seconds: seconds - 1 };
        } else if (minutes > 0) {
          return { ...prev, minutes: minutes - 1, seconds: 59 };
        } else if (hours > 0) {
          return { hours: hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: initialHours, minutes: initialMinutes, seconds: initialSeconds };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [initialHours, initialMinutes, initialSeconds]);

  if (compact) {
      const totalSeconds = timeLeft.hours * 3600 + timeLeft.minutes * 60 + timeLeft.seconds;
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      const timeString = h > 0
        ? `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
        : `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
      return <span className={`font-bold ${className}`}>{timeString}</span>;
  }

  return (
    <div className="flex items-center gap-1 text-white font-bold">
      <span className="bg-black px-2 py-1 rounded text-sm">{timeLeft.hours.toString().padStart(2, '0')}h</span>
      <span className="bg-black px-2 py-1 rounded text-sm">{timeLeft.minutes.toString().padStart(2, '0')}min</span>
      <span className="bg-black px-2 py-1 rounded text-sm">{timeLeft.seconds.toString().padStart(2, '0')}s</span>
    </div>
  );
};

export default CountdownTimer;
