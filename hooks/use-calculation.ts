'use client';

import { useState, useMemo } from 'react';
import { calculateEarnings, CalculationResult } from '@/lib/calculate';
import {
  DEFAULT_STREAMS,
  DEFAULT_PLATFORM,
  DEFAULT_DEAL_PERCENTAGE,
  DEFAULT_LOCATION,
} from '@/data/constants';

export function useCalculation() {
  const [streams, setStreams] = useState(DEFAULT_STREAMS);
  const [platform, setPlatform] = useState(DEFAULT_PLATFORM);
  const [dealType, setDealType] = useState(DEFAULT_DEAL_PERCENTAGE);
  const [location, setLocation] = useState(DEFAULT_LOCATION);

  const results: CalculationResult = useMemo(() => {
    return calculateEarnings({
      streams,
      platformId: platform,
      dealPercentage: dealType,
      locationValue: location,
    });
  }, [streams, platform, dealType, location]);

  return {
    streams,
    setStreams,
    platform,
    setPlatform,
    dealType,
    setDealType,
    location,
    setLocation,
    results,
  };
}
