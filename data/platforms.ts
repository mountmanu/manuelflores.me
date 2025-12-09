export interface Platform {
  id: string;
  name: string;
  min: number;
  max: number;
  avg: number;
  color: string;
  note: string;
}

export const platformRates: Record<string, Platform> = {
  spotify: {
    id: 'spotify',
    name: 'Spotify',
    min: 0.003,
    max: 0.005,
    avg: 0.004,
    color: '#1DB954',
    note: 'Includes 1,000-stream minimum threshold (2024 policy)',
  },
  apple: {
    id: 'apple',
    name: 'Apple Music',
    min: 0.007,
    max: 0.01,
    avg: 0.0085,
    color: '#FC3C44',
    note: 'Generally higher rates due to no free tier',
  },
  youtube: {
    id: 'youtube',
    name: 'YouTube Music',
    min: 0.002,
    max: 0.004,
    avg: 0.003,
    color: '#FF0000',
    note: 'Includes Content ID revenue when applicable',
  },
  amazon: {
    id: 'amazon',
    name: 'Amazon Music',
    min: 0.004,
    max: 0.005,
    avg: 0.0045,
    color: '#00A8E1',
    note: 'Rates vary by subscription tier',
  },
  tidal: {
    id: 'tidal',
    name: 'Tidal',
    min: 0.008,
    max: 0.013,
    avg: 0.01,
    color: '#000000',
    note: 'Highest per-stream rates, smaller user base',
  },
  deezer: {
    id: 'deezer',
    name: 'Deezer',
    min: 0.003,
    max: 0.005,
    avg: 0.004,
    color: '#A238FF',
    note: 'Testing user-centric payment model',
  },
};

const platformKeys = Object.keys(platformRates);
export const averagePlatformRate: Platform = {
  id: 'average',
  name: 'Average (All Platforms)',
  min: platformKeys.reduce((sum, k) => sum + platformRates[k].min, 0) / platformKeys.length,
  max: platformKeys.reduce((sum, k) => sum + platformRates[k].max, 0) / platformKeys.length,
  avg: platformKeys.reduce((sum, k) => sum + platformRates[k].avg, 0) / platformKeys.length,
  color: '#6B7280',
  note: 'Weighted average across major streaming platforms',
};

export function getPlatform(id: string): Platform {
  if (id === 'average') return averagePlatformRate;
  return platformRates[id] || platformRates.spotify;
}

export const allPlatforms: Platform[] = [
  ...Object.values(platformRates),
  averagePlatformRate,
];
