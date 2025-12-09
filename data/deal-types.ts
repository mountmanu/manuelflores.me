export interface DealType {
  id: string;
  label: string;
  percentage: number;
  description: string;
}

export const dealTypes: DealType[] = [
  {
    id: 'self',
    label: '100%',
    percentage: 100,
    description: 'Self-released (DistroKid, TuneCore)',
  },
  {
    id: 'indie',
    label: '80%',
    percentage: 80,
    description: 'Indie label / favorable deal',
  },
  {
    id: 'traditional',
    label: '50%',
    percentage: 50,
    description: 'Traditional label deal',
  },
  {
    id: 'custom',
    label: 'Custom',
    percentage: -1,
    description: 'Enter your percentage',
  },
];
