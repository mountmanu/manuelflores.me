export function getCountryMultiplier(location: number): number {
  if (location >= 85) return 1.0;
  if (location >= 60) {
    const t = (location - 60) / 25;
    return 0.7 + t * 0.3;
  }
  if (location >= 35) {
    const t = (location - 35) / 25;
    return 0.3 + t * 0.4;
  }
  if (location >= 15) {
    const t = (location - 15) / 20;
    return 0.1 + t * 0.2;
  }
  return 0.1;
}

export function getLocationLabel(location: number): string {
  if (location >= 85) return 'Mostly Premium Markets (USA, UK, Nordics)';
  if (location >= 60) return 'Mix of Premium & Developed Markets';
  if (location >= 35) return 'Mix of Developed & Emerging Markets';
  if (location >= 15) return 'Mostly Emerging Markets (LATAM, SEA)';
  return 'Mostly Developing Markets (India, Africa)';
}
