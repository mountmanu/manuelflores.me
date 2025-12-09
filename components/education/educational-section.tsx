'use client';

import { ChevronDown, TrendingUp, Globe, Waves, Wallet } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const iconMap = {
  range: TrendingUp,
  globe: Globe,
  pool: Waves,
  wallet: Wallet,
} as const;

interface EducationalSectionProps {
  title: string;
  question: string;
  content: string[];
  icon?: keyof typeof iconMap;
  defaultOpen?: boolean;
}

export function EducationalSection({
  title,
  question,
  content,
  icon,
  defaultOpen = false,
}: EducationalSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const Icon = icon ? iconMap[icon] : null;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="flex items-center justify-between w-full p-4 text-left hover:bg-secondary/50 rounded-lg transition-colors group">
        <div className="flex items-start gap-3">
          {Icon && (
            <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5 group-hover:bg-primary/20 transition-colors">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div>
            <p className="text-xs text-primary font-medium uppercase tracking-wider mb-1">
              {title}
            </p>
            <p className="font-medium text-sm md:text-base">{question}</p>
          </div>
        </div>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-muted-foreground transition-transform duration-200 shrink-0 ml-2',
            isOpen && 'rotate-180'
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="px-4 pb-4">
        <ul className={cn("space-y-3 text-sm text-muted-foreground", Icon && "ml-11")}>
          {content.map((item, index) => (
            <li key={index} className="flex gap-2">
              <span className="text-primary mt-1 shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
