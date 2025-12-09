'use client';

import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { CalculationResult } from '@/lib/calculate';
import { formatCurrency } from '@/lib/format';

interface ResultsDisplayProps {
  results: CalculationResult;
}

function AnimatedCurrency({ value }: { value: number }) {
  const spring = useSpring(0, { stiffness: 100, damping: 30 });
  const display = useTransform(spring, (v) => formatCurrency(v));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
}

export function ResultsDisplay({ results }: ResultsDisplayProps) {
  const { minEarnings, maxEarnings, midEarnings, comparisons, platform } = results;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Main earnings display with glow */}
      <div className="text-center results-glow py-4">
        <p className="text-sm text-muted-foreground mb-3">Estimated Earnings</p>
        <div className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text tabular-nums">
          <AnimatedCurrency value={minEarnings} />
          <span className="text-muted-foreground mx-1 sm:mx-2">—</span>
          <AnimatedCurrency value={maxEarnings} />
        </div>
        <p className="text-sm text-muted-foreground mt-3">
          Mid-point: <span className="text-foreground font-medium">{formatCurrency(midEarnings)}</span>
        </p>
      </div>

      {/* Platform indicator */}
      <div className="flex items-center justify-center gap-2 text-sm">
        <div
          className="w-3 h-3 rounded-full ring-2 ring-offset-2 ring-offset-card"
          style={{ backgroundColor: platform.color, boxShadow: `0 0 10px ${platform.color}40` }}
        />
        <span className="text-muted-foreground">Based on {platform.name} rates</span>
      </div>

      {/* Context comparisons */}
      <div className="bg-secondary/30 rounded-lg p-4 space-y-3 border border-border/50">
        <p className="text-sm text-muted-foreground font-medium">That&apos;s equivalent to:</p>
        <ul className="space-y-2 text-sm">
          <li className="flex justify-between items-center">
            <span className="text-muted-foreground">Hours at US minimum wage</span>
            <span className="font-semibold tabular-nums text-foreground">
              {comparisons.minimumWageHours < 1
                ? `${Math.round(comparisons.minimumWageHours * 60)} min`
                : `${comparisons.minimumWageHours.toFixed(1)} hrs`}
            </span>
          </li>
          <li className="flex justify-between items-center">
            <span className="text-muted-foreground">Spotify Premium subscriptions</span>
            <span className="font-semibold tabular-nums text-foreground">
              {comparisons.spotifySubscriptions.toFixed(1)}
            </span>
          </li>
        </ul>
      </div>
    </motion.div>
  );
}
