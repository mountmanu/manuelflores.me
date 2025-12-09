export interface EducationalSection {
  id: string;
  title: string;
  question: string;
  content: string[];
  icon: 'range' | 'globe' | 'pool' | 'wallet';
}

export const educationalSections: EducationalSection[] = [
  {
    id: 'why-range',
    title: 'Why a Range?',
    question: 'Why is this a range instead of an exact number?',
    icon: 'range',
    content: [
      'Streaming platforms use a "streamshare" model, not a fixed per-stream rate.',
      'Each month, the platform\'s total revenue is divided among all artists based on their share of total streams.',
      'Your actual rate depends on how much total revenue the platform made that month and how many streams occurred globally.',
      'Months with more premium subscribers = higher rates. Holiday months often pay better than summer.',
    ],
  },
  {
    id: 'why-location',
    title: 'Location Matters',
    question: 'Why does listener location affect my earnings?',
    icon: 'globe',
    content: [
      'A stream from Norway is NOT equal to a stream from India in terms of revenue.',
      'Spotify Premium costs ~$11/month in the USA but only ~$2/month in India (purchasing power parity).',
      'Premium subscribers generate more revenue than free tier listeners (who generate ad revenue only).',
      'Artists with audiences in USA, UK, and Nordics earn 5-10x more per stream than those with audiences in emerging markets.',
    ],
  },
  {
    id: 'no-fixed-rate',
    title: 'The Pool Model',
    question: 'Why isn\'t there a fixed per-stream rate?',
    icon: 'pool',
    content: [
      'Spotify doesn\'t pay $0.004 per stream. That\'s a calculated average, not a rate.',
      'Here\'s how it actually works: All subscription and ad revenue goes into a monthly pool.',
      'That pool is divided among rights holders based on their percentage of total streams.',
      'So "per-stream rate" = Total Pool / Total Streams. It changes every month.',
      'This is why your rate can vary from $0.003 to $0.006 on the same platform.',
    ],
  },
  {
    id: 'other-royalties',
    title: 'Other Income',
    question: 'What about publishing and other royalties?',
    icon: 'wallet',
    content: [
      'This calculator shows RECORDING royalties only (what you get as the performer/master owner).',
      'If you also WROTE the song, you\'re owed PUBLISHING royalties separately.',
      'Publishing royalties come from your PRO (ASCAP, BMI, SESAC) and the MLC (mechanical royalties).',
      'Neighboring rights (via SoundExchange) apply to non-interactive streams (radio, Pandora).',
      'Make sure you\'re registered with all relevant organizations to collect everything you\'re owed.',
    ],
  },
];
