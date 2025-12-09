import { MIN_STREAMS, MAX_STREAMS } from '@/data/constants';

export function sliderToStreams(sliderValue: number): number {
  const minLog = Math.log10(MIN_STREAMS);
  const maxLog = Math.log10(MAX_STREAMS);
  const scale = minLog + (maxLog - minLog) * (sliderValue / 100);
  return Math.round(Math.pow(10, scale));
}

export function streamsToSlider(streams: number): number {
  const minLog = Math.log10(MIN_STREAMS);
  const maxLog = Math.log10(MAX_STREAMS);
  const clamped = Math.max(MIN_STREAMS, Math.min(MAX_STREAMS, streams));
  const streamLog = Math.log10(clamped);
  return ((streamLog - minLog) / (maxLog - minLog)) * 100;
}
