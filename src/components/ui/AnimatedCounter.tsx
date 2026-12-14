import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationSec?: number;
}

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  durationSec = 1.4,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : 1;

  const [displayValue, setDisplayValue] = useState(() => (prefersReduced ? value : 0));

  useEffect(() => {
    if (!isInView || prefersReduced) return;

    const controls = animate(0, value, {
      duration: durationSec,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(latest),
    });

    return () => controls.stop();
  }, [durationSec, isInView, prefersReduced, value]);

  const formatted =
    decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue).toLocaleString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
