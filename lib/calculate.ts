import { getPlatform, Platform } from '@/data/platforms';
import { getCountryMultiplier } from '@/data/country-tiers';
import { US_MINIMUM_WAGE, SPOTIFY_SUBSCRIPTION } from '@/data/constants';

export interface CalculationInput {
  streams: number;
  platformId: string;
  dealPercentage: number;
  locationValue: number;
}

export interface CalculationResult {
  minEarnings: number;
  maxEarnings: number;
  midEarnings: number;
  breakdown: {
    grossMin: number;
    grossMax: number;
    labelCut: number;
    artistEarnings: number;
  };
  comparisons: {
    minimumWageHours: number;
    spotifySubscriptions: number;
  };
  platform: Platform;
  countryMultiplier: number;
  artistShare: number;
}

export function calculateEarnings(input: CalculationInput): CalculationResult {
  const platform = getPlatform(input.platformId);
  const countryMultiplier = getCountryMultiplier(input.locationValue);
  const artistShare = input.dealPercentage / 100;

  const grossMin = input.streams * platform.min * countryMultiplier;
  const grossMax = input.streams * platform.max * countryMultiplier;
  const grossMid = (grossMin + grossMax) / 2;

  const minEarnings = grossMin * artistShare;
  const maxEarnings = grossMax * artistShare;
  const midEarnings = grossMid * artistShare;

  const labelCut = grossMid * (1 - artistShare);

  return {
    minEarnings,
    maxEarnings,
    midEarnings,
    breakdown: {
      grossMin,
      grossMax,
      labelCut,
      artistEarnings: midEarnings,
    },
    comparisons: {
      minimumWageHours: midEarnings / US_MINIMUM_WAGE,
      spotifySubscriptions: midEarnings / SPOTIFY_SUBSCRIPTION,
    },
    platform,
    countryMultiplier,
    artistShare,
  };
}
