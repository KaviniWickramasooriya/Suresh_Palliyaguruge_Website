
import leagoCampaign from '../assets/images/portfolio/leago-campaign.jpg';
import leagoStudio from '../assets/images/portfolio/leago-studio.jpg';
import crystalAwards from '../assets/images/portfolio/crystal-awards-2026.jpeg';

const files = import.meta.glob(
  '../assets/images/**/*.webp',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

const img = (path: string, w: number) =>
  files[`../assets/images/${path}-${w}.webp`];

export interface Photo {
  src: string;
  srcSet?: string;
  full: string;
  width?: number;
  height?: number;
  alt: string;
}

export interface GalleryItem {
  photo: Photo;
  title: string;
  credit?: string;
  categories: Category[];
}

const photo = (
  path: string,
  width: number,
  height: number,
  alt: string
): Photo => ({
  src: img(path, 1280),
  full: img(path, 2048),
  srcSet: `${img(path, 640)} 640w, ${img(path, 1280)} 1280w, ${img(path, 2048)} 2048w`,
  width,
  height,
  alt,
});

// For JPG, JPEG and PNG images
const directPhoto = (src: string, alt: string): Photo => ({
  src,
  full: src,
  alt,
});

export const cutout = {
  src: img('hero/suresh-cutout', 1400),
  srcSet: [800, 1400, 2048]
    .map((w) => `${img('hero/suresh-cutout', w)} ${w}w`)
    .join(', '),
};

export const photos = {
  redStudio: photo(
    'portfolio/red-studio',
    2048,
    2048,
    'Suresh Palliyaguruge in a white open-collar shirt against a deep red studio backdrop'
  ),

  redSuit: photo(
    'portfolio/red-suit',
    1728,
    2304,
    'Suresh Palliyaguruge in a patterned red suit with a blue velvet lapel'
  ),

  naabhi: photo(
    'portfolio/naabhi',
    1728,
    2304,
    'Suresh Palliyaguruge in a sheer black top at the Naabhi Fashion Show'
  ),

  newsprint: photo(
    'portfolio/newsprint',
    2048,
    2048,
    'Editorial studio concept: newspaper-print shirt'
  ),

  sash: photo(
    'achievements/sash',
    1449,
    2576,
    'Suresh Palliyaguruge smiling in traditional attire with winner sashes'
  ),

  // Crystal Awards 2026
  crystalAwards: directPhoto(
    crystalAwards,
    'Suresh Palliyaguruge holding two Crystal Awards 2026 trophies'
  ),

  // LEAGO Fashion
  leagoCampaign: directPhoto(
    leagoCampaign,
    'Suresh Palliyaguruge in the LEAGO fashion campaign'
  ),

  leagoStudio: directPhoto(
    leagoStudio,
    'Suresh Palliyaguruge at the LEAGO fashion studio'
  ),
};

// PORTFOLIO CATEGORIES

export const categories = [
  'All',
  'Fashion',
  'Editorial',
  'Commercial',
  'Achievements',
  'Casual & Streetwear',
  'Portraits',
  'Behind The Scenes',
] as const;

export type Category = Exclude<
  (typeof categories)[number],
  'All'
>;

// BUILT-IN PORTFOLIO PHOTOS

const builtIn: GalleryItem[] = [
  {
    photo: photos.redSuit,
    title: 'Scarlet Tailoring',
    categories: ['Fashion', 'Portraits'],
  },

  {
    photo: photos.redStudio,
    title: 'White on Crimson',
    categories: ['Editorial', 'Fashion', 'Portraits'],
  },

  {
    photo: photos.naabhi,
    title: 'Naabhi Fashion Show',
    credit: 'Janith Podinilame Photography',
    categories: ['Fashion', 'Behind The Scenes'],
  },

  {
    photo: photos.sash,
    title: 'Crowned',
    categories: ['Achievements'],
  },

  {
    photo: photos.newsprint,
    title: 'Front Page',
    credit: 'Model with Ruki | Moonlight Studio',
    categories: ['Editorial'],
  },

  // CRYSTAL AWARDS 2026

  {
    photo: photos.crystalAwards,
    title: 'Crystal Awards 2026',
    categories: ['Achievements'],
  },

  // LEAGO COMMERCIAL + CASUAL & STREETWEAR

  {
    photo: photos.leagoStudio,
    title: 'LEAGO Studio',
    categories: ['Commercial', 'Casual & Streetwear'],
  },

  // LEAGO CASUAL & STREETWEAR

  {
    photo: photos.leagoCampaign,
    title: 'LEAGO Campaign',
    categories: ['Casual & Streetwear'],
  },
];

// AUTOMATIC GALLERY FOLDER CATEGORIES

const folders: Record<string, Category> = {
  fashion: 'Fashion',
  editorial: 'Editorial',
  commercial: 'Commercial',
  traditional: 'Achievements',
  achievements: 'Achievements',
  casual: 'Casual & Streetwear',
  'casual-streetwear': 'Casual & Streetwear',
  portraits: 'Portraits',
  'behind-the-scenes': 'Behind The Scenes',
};

const added = import.meta.glob(
  '../assets/images/gallery/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',
  { eager: true, query: '?url', import: 'default' }
) as Record<string, string>;

// FINAL GALLERY

export const gallery: GalleryItem[] = [
  ...builtIn,

  ...Object.entries(added).flatMap<GalleryItem>(([path, src]) => {
    const folder = path.split('/').at(-2) ?? '';
    const category = folders[folder];

    if (!category) return [];

    return [
      {
        photo: {
          src,
          full: src,
          alt: `Suresh Palliyaguruge, ${category} photograph`,
        },
        title: category,
        categories: [category],
      },
    ];
  }),
];
