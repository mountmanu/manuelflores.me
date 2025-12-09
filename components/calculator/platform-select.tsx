'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { allPlatforms, getPlatform } from '@/data/platforms';

interface PlatformSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function PlatformSelect({ value, onChange }: PlatformSelectProps) {
  const selected = getPlatform(value);

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">Streaming Platform</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full">
          <SelectValue>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: selected.color }}
              />
              {selected.name}
            </div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {allPlatforms.map((platform) => (
            <SelectItem key={platform.id} value={platform.id}>
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: platform.color }}
                />
                {platform.name}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">{selected.note}</p>
    </div>
  );
}
