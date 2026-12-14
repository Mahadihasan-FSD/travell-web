import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from 'motion/react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked upward editorial text reveal triggered when scrolled into view.
 */
export function RevealLine({
  children,
  delay = 0,
  className = '',
}: RevealLineProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.65,
          delay,
          ease: EASE_OUT_EXPO,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}

/**
 * Smooth compositor-only scroll reveal container.
 */
export function RevealBlock({
  children,
  delay = 0,
  y = 24,
  x = 0,
  className = '',
}: RevealBlockProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.6,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedMetricProps {
  value: string;
  className?: string;
}

/**
 * Parses values like "42+", "98.6%", "1,420", "4.96/5", "15 min", "24/7"
 * and animates the leading numeric figure smoothly when scrolled into view.
 */
export function AnimatedMetric({ value, className = '' }: AnimatedMetricProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(value);
      return;
    }
    if (!isInView) return;

    // Keep composite ratios like "24/7" static so both numbers stay meaningful
    if (value === '24/7') {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([\d,.]+)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const rawNum = match[1];
    const suffix = match[2] ?? '';
    const hasComma = rawNum.includes(',');
    const decimalMatch = rawNum.match(/\.(\d+)/);
    const decimals = decimalMatch ? decimalMatch[1].length : 0;
    const target = parseFloat(rawNum.replace(/,/g, ''));

    if (Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, target, {
      duration: 0.95,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        const formatted = latest.toFixed(decimals);
        if (hasComma) {
          const [intPart, decPart] = formatted.split('.');
          const withCommas = Number(intPart).toLocaleString('en-US');
          setDisplay(
            (decPart !== undefined ? `${withCommas}.${decPart}` : withCommas) +
              suffix
          );
        } else {
          setDisplay(formatted + suffix);
        }
      },
      onComplete: () => {
        setDisplay(value);
      },
    });

    return () => controls.stop();
  }, [value, isInView, shouldReduceMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

interface InteractiveGlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  xOffset?: number;
  yOffset?: number;
  immediate?: boolean;
}

/**
 * Glass card with scroll-triggered reveal, hover elevation, and subtle cursor-tracking spotlight.
 */
export function InteractiveGlassCard({
  children,
  className = '',
  delay = 0,
  xOffset = 0,
  yOffset = 22,
  immediate = false,
}: InteractiveGlassCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const initialProps = shouldReduceMotion
    ? false
    : { opacity: 0, x: xOffset, y: yOffset };

  const motionProps = immediate
    ? {
        initial: initialProps,
        animate: { opacity: 1, x: 0, y: 0 },
        transition: { duration: 0.6, delay, ease: EASE_OUT_EXPO },
      }
    : {
        initial: initialProps,
        whileInView: { opacity: 1, x: 0, y: 0 },
        viewport: { once: true, amount: 0.16 },
        transition: { duration: 0.6, delay, ease: EASE_OUT_EXPO },
      };

  return (
    <motion.article
      ref={cardRef}
      {...motionProps}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-white/35 ${className}`}
    >
      {/* Subtle cursor-following radial sheen */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(10, 102, 255, 0.18), rgba(255, 255, 255, 0.05) 45%, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}
