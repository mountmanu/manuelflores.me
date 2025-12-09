'use client';

import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { getLocationLabel } from '@/data/country-tiers';

interface LocationSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function LocationSlider({ value, onChange }: LocationSliderProps) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Audience Location</Label>
      <Slider
        value={[value]}
        onValueChange={(values) => onChange(values[0])}
        min={0}
        max={100}
        step={5}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Emerging Markets</span>
        <span>Premium Markets</span>
      </div>
      <p className="text-xs text-muted-foreground">
        {getLocationLabel(value)}
      </p>
    </div>
  );
}
