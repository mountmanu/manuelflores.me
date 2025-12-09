'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { CalculationResult } from '@/lib/calculate';
import { getBreakdownChartData } from '@/lib/chart-data';
import { formatCurrency } from '@/lib/format';

interface BreakdownChartProps {
  results: CalculationResult;
}

export function BreakdownChart({ results }: BreakdownChartProps) {
  const data = getBreakdownChartData(results);

  if (results.artistShare === 1) {
    return (
      <div className="text-center py-4 text-sm text-muted-foreground">
        100% of earnings go to you (self-released)
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Earnings Breakdown</p>
      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" width={100} tick={{ fill: '#a3a3a3', fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                background: '#141414',
                border: '1px solid #262626',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="value" animationDuration={800}>
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
