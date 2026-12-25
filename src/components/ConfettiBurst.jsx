import { useEffect, useMemo, useState } from 'react';

const COLORS = ['#FACC15', '#7C3AED', '#059669', '#EA580C', '#102A43', '#38BDF8'];

function shouldReduceMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function ConfettiBurst() {
  const [visible, setVisible] = useState(() => !shouldReduceMotion());

  const pieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, idx) => ({
        id: idx,
        left: `${6 + ((idx * 3.8) % 88)}%`,
        delay: `${(idx % 6) * 0.08}s`,
        duration: `${1.8 + (idx % 4) * 0.2}s`,
        color: COLORS[idx % COLORS.length],
        size: idx % 3 === 0 ? 'h-3 w-2' : 'h-2.5 w-2.5',
        shape: idx % 2 === 0 ? 'rounded-sm' : 'rounded-full',
      })),
    []
  );

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-72 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            left: piece.left,
            backgroundColor: piece.color,
            animationDelay: piece.delay,
            animationDuration: piece.duration,
          }}
          className={`absolute top-0 animate-confettiFall opacity-0 ${piece.size} ${piece.shape}`}
        />
      ))}
    </div>
  );
}