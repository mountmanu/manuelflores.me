'use client';

import { Card } from '@/components/ui/card';
import { StreamInput } from './stream-input';
import { PlatformSelect } from './platform-select';
import { DealType } from './deal-type';
import { LocationSlider } from './location-slider';
import { ResultsDisplay } from './results-display';
import { BreakdownChart } from './breakdown-chart';
import { ShareButton } from './share-button';
import { useCalculation } from '@/hooks/use-calculation';

export function Calculator() {
  const {
    streams,
    setStreams,
    platform,
    setPlatform,
    dealType,
    setDealType,
    location,
    setLocation,
    results,
  } = useCalculation();

  return (
    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
      {/* Results - shown first on mobile */}
      <Card className="p-5 md:p-6 md:order-2 hover-card glow-card">
        <ResultsDisplay results={results} />
        <div className="mt-6">
          <BreakdownChart results={results} />
        </div>
        <div className="mt-6 flex justify-center">
          <ShareButton results={results} streams={streams} />
        </div>
      </Card>

      {/* Inputs */}
      <Card className="p-5 md:p-6 space-y-6 md:space-y-8 md:order-1 hover-card">
        <StreamInput value={streams} onChange={setStreams} />
        <PlatformSelect value={platform} onChange={setPlatform} />
        <DealType value={dealType} onChange={setDealType} />
        <LocationSlider value={location} onChange={setLocation} />
      </Card>
    </div>
  );
}
