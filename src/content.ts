// All the words on the site live here. Edit this file to update the page.

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const site = {
  name: 'How Flow Can You Go',
  teacher: 'Natalie Gilbert',
  tagline: 'Pittsburgh Yoga Teacher',
  instagram: {
    handle: '@howflowcanyougo',
    url: 'https://www.instagram.com/howflowcanyougo/',
  },
};

// Put photos in src/photos, import them above, and add them here.
export const photos: { hero?: Photo; portrait?: Photo } = {};

export const classes = [{ when: 'Sundays at 10:15 AM', where: 'Crunch Fitness' }];

export const about =
  'Natalie is an RYT-200 yoga instructor with a passion for sharing the practice of yoga with others. A dedicated yogi for over 10 years, she believes yoga is a physical, mental and spiritual practice that uses movement and mindfulness to enable deep relaxation, meditation and awareness. Outside of yoga, Natalie thrives in the corporate world as a Software Engineering Manager.';

export const training: { title: string; from?: string; details: string }[] = [
  {
    title: 'RYT-200, Vinyasa Yoga',
    from: 'Yoga Alliance, YogaSix South Hills',
    details:
      'Training included anatomy and physiology intensives, hands-on adjustment practicals, assessment-based practice teaching, sequencing observations, pranayama techniques, professional ethics, and inquiry into the history, culture and philosophy of yoga.',
  },
  {
    title: '30-Hour Yin Yoga Teacher Training',
    from: 'YogaSix South Hills',
    details: 'Focused on the anatomy and history of Yin Yoga.',
  },
  { title: 'American Red Cross', details: 'Adult First Aid, CPR and AED' },
];

export const experience = [
  { place: 'YogaSix South Hills', dates: 'April 2025 to present' },
  { place: 'Crunch Fitness', dates: 'July 2024 to present' },
];
