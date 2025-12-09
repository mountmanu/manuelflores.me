'use client';

import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { STREAM_PRESETS, MIN_STREAMS, MAX_STREAMS } from '@/data/constants';
import { sliderToStreams, streamsToSlider } from '@/lib/slider-utils';
import { formatNumber } from '@/lib/format';

interface StreamInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function StreamInput({ value, onChange }: StreamInputProps) {
  const sliderValue = streamsToSlider(value);

  const handleSliderChange = (values: number[]) => {
    onChange(sliderToStreams(values[0]));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value.replace(/,/g, ''), 10);
    if (!isNaN(num)) {
      onChange(Math.max(MIN_STREAMS, Math.min(MAX_STREAMS, num)));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Number of Streams</Label>
        <span className="text-2xl font-bold text-primary tabular-nums">
          {formatNumber(value)}
        </span>
      </div>

      <Slider
        value={[sliderValue]}
        onValueChange={handleSliderChange}
        min={0}
        max={100}
        step={0.5}
        className="w-full"
      />

      <div className="flex gap-2 flex-wrap">
        {STREAM_PRESETS.map((preset) => (
          <Button
            key={preset.value}
            variant={value === preset.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChange(preset.value)}
          >
            {preset.label}
          </Button>
        ))}
        <Input
          type="text"
          placeholder="Custom"
          value={value.toLocaleString()}
          onChange={handleInputChange}
          className="w-28 h-9"
        />
      </div>
    </div>
  );
}
