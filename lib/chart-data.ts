import { CalculationResult } from './calculate';

export interface ChartDataPoint {
  name: string;
  value: number;
  fill: string;
}

export function getBreakdownChartData(result: CalculationResult): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];

  if (result.artistShare < 1) {
    data.push({
      name: 'Label/Distributor',
      value: result.breakdown.labelCut,
      fill: '#6B7280',
    });
  }

  data.push({
    name: 'Your Earnings',
    value: result.breakdown.artistEarnings,
    fill: '#22C55E',
  });

  return data;
}
