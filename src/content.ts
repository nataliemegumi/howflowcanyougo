// All the words and photos on the site are set here. Edit this file to update the page.
import portrait from './photos/portrait.webp';
import prayerHands from './photos/prayer-hands.webp';
import studioBackbend from './photos/studio-backbend.webp';
import woodsBackbend from './photos/woods-backbend.webp';

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const site = {
  teacher: 'Natalie',
  tagline: 'Pittsburgh Yoga Teacher',
  instagram: {
    handle: '@howflowcanyougo',
    url: 'https://www.instagram.com/howflowcanyougo/',
  },
  youtube: {
    handle: '@howflowcanyougo',
    url: 'https://www.youtube.com/@howflowcanyougo',
  },
  spotify: {
    handle: '@howflowcanyougo',
    url: 'https://open.spotify.com/user/uq32yver1yqwd2makkkzfwysw',
  },
};

export const photos: { hero: Photo; portrait: Photo; gallery: Photo[] } = {
  hero: {
    src: woodsBackbend,
    alt: 'Natalie kneeling in a deep backbend on a wooden deck in the woods',
    width: 1000,
    height: 1250,
  },
  portrait: { src: portrait, alt: 'Natalie smiling', width: 800, height: 1000 },
  gallery: [
    {
      src: prayerHands,
      alt: 'Natalie with eyes closed and palms pressed together in front of her face',
      width: 843,
      height: 1054,
    },
    {
      src: studioBackbend,
      alt: 'Natalie in camel pose on a yoga mat in a sunlit studio',
      width: 900,
      height: 1125,
    },
  ],
};

export const classes = [
  {
    name: 'Yoga Body Sculpt',
    when: 'Sundays at 10:15 AM',
    where: 'Crunch Fitness Pleasant Hills',
  },
];

// Studios where Natalie substitutes, so there is no fixed class time.
export const subbing = [{ where: 'YogaSix South Hills' }];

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
