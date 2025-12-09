// Stream input limits
export const MIN_STREAMS = 100;
export const MAX_STREAMS = 10_000_000;
export const DEFAULT_STREAMS = 10_000;

// Stream presets for quick selection
export const STREAM_PRESETS = [
  { label: '1K', value: 1_000 },
  { label: '10K', value: 10_000 },
  { label: '100K', value: 100_000 },
  { label: '1M', value: 1_000_000 },
] as const;

// Location slider
export const DEFAULT_LOCATION = 75; // Leans toward premium markets

// Deal type
export const DEFAULT_DEAL_PERCENTAGE = 100; // Self-released

// Default platform
export const DEFAULT_PLATFORM = 'spotify';

// Comparison reference values
export const US_MINIMUM_WAGE = 7.25;
export const SPOTIFY_SUBSCRIPTION = 11.99;

// Disclaimer text
export const DISCLAIMER_TEXT = `Estimates based on publicly available data and industry averages. Actual payments vary based on platform revenue, listener location, subscription type, and your distribution agreement. This tool is educational, not financial advice.`;
