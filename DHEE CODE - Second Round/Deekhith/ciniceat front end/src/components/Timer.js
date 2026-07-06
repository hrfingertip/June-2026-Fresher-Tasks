import React, { useEffect, useState } from 'react';

// Counts down to a fixed target timestamp (ISO string) rather than a fixed
// duration, so the timer stays accurate even if the tab loses focus or re-renders.
export default function Timer({ targetTime, onExpire }) {
  const calcRemaining = () =>
    Math.max(0, Math.floor((new Date(targetTime).getTime() - Date.now()) / 1000));

  const [remaining, setRemaining] = useState(calcRemaining());

  useEffect(() => {
    const interval = setInterval(() => {
      const secs = calcRemaining();
      setRemaining(secs);
      if (secs <= 0) {
        clearInterval(interval);
        if (onExpire) onExpire();
      }
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetTime]);

  const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
  const seconds = String(remaining % 60).padStart(2, '0');
  const isLow = remaining <= 60;

  return (
    <span style={{ fontWeight: 800, color: isLow ? '#ff4d67' : '#eaeaea' }}>
      {minutes}:{seconds}
    </span>
  );
}
