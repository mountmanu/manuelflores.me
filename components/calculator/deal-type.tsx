'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dealTypes } from '@/data/deal-types';

interface DealTypeProps {
  value: number;
  onChange: (value: number) => void;
}

export function DealType({ value, onChange }: DealTypeProps) {
  const [isCustom, setIsCustom] = useState(false);

  const handleSelect = (percentage: number) => {
    if (percentage === -1) {
      setIsCustom(true);
    } else {
      setIsCustom(false);
      onChange(percentage);
    }
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value, 10);
    if (!isNaN(num)) {
      onChange(Math.max(0, Math.min(100, num)));
    }
  };

  const currentPreset = dealTypes.find(d => d.percentage === value);

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium">Your Royalty Share</Label>
      <div className="flex gap-2 flex-wrap">
        {dealTypes.map((deal) => (
          <Button
            key={deal.id}
            variant={
              (deal.percentage === value && !isCustom) || (deal.id === 'custom' && isCustom)
                ? 'default'
                : 'outline'
            }
            size="sm"
            onClick={() => handleSelect(deal.percentage)}
          >
            {deal.label}
          </Button>
        ))}
      </div>

      {isCustom && (
        <div className="flex items-center gap-2">
          <Input
            type="number"
            min={0}
            max={100}
            value={value}
            onChange={handleCustomChange}
            className="w-20"
          />
          <span className="text-muted-foreground">%</span>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        {isCustom
          ? 'Enter your specific royalty percentage'
          : currentPreset?.description || 'Select your deal type'}
      </p>
    </div>
  );
}
