export type Category = 'Seascape' | 'Travel'

export type Photograph = {
  id: string
  index: string
  principle: 'Harmony' | 'Variety' | 'Contrast' | 'Emphasis'
  title: string
  description: string
  alt: string
  category: Category
  location?: string
  exif: {
    camera: string
    lens: string
    aperture: string
    shutter: string
    iso: number
    focal: string
    exposure?: string
    date: string
  }
}

export type Series = {
  id: string
  title: string
  year: string
  summary: string
  cover: string
  photographIds: string[]
}

export const photographer = {
  name: 'Muhamad Syazmi Rafizee Bin Rasid',
  displayName: 'Syazmi Rafizee',
  shortName: 'S. Rafizee',
  discipline: 'Landscape · Seascape · Travel',
  institution: 'Universiti Malaysia Sarawak · Faculty of Applied and Creative Arts',
  course: 'GKU1033 Digital Photography & Social Media Imaging',
  instagram: { handle: 'roughmidnight13', url: 'https://www.instagram.com/roughmidnight13/' },
} as const

export const photographs: Photograph[] = [
  {
    id: 'harmony',
    index: '01',
    principle: 'Harmony',
    title: 'Golden Serenity',
    description:
      'This photograph demonstrates the principle of harmony through the natural blending of golden, orange and yellow tones across the sky and sea. The reflection of the setting sun creates a visual connection between the sky and water, while the calm ocean and soft cloud formations contribute to a peaceful and cohesive composition. The consistent warm colour palette brings all the visual elements together, creating a sense of tranquillity.',
    alt: 'A low sun on the horizon of a calm sea, its reflection drawn down a wet sand shore in a single column of gold beneath a sky of amber cloud.',
    category: 'Seascape',
    exif: {
      camera: 'Apple iPhone XS Max',
      lens: 'Wide camera · 26 mm',
      aperture: 'f/1.8',
      shutter: '1/1250 s',
      iso: 25,
      focal: '40 mm',
      date: '2 July 2025, 06:44',
    },
  },
  {
    id: 'variety',
    index: '02',
    principle: 'Variety',
    title: "Nature's Beautiful Diversity",
    description:
      'This photograph demonstrates the principle of variety through the combination of different natural elements, including rocks of various sizes, ocean waves, reflective wet sand and colourful cloud formations. The differences in shapes, textures, colours and forms create visual interest throughout the composition. The dramatic sunset adds depth and enhances the diversity of elements, bringing the overall photograph to life.',
    alt: 'A field of dark boulders of different sizes scattered across wet sand at low tide, waves breaking behind them under a wide sky of red and orange cloud.',
    category: 'Seascape',
    exif: {
      camera: 'Apple iPhone 14',
      lens: 'Main camera · 26 mm',
      aperture: 'f/1.5',
      shutter: '1/120 s',
      iso: 50,
      focal: '39 mm',
      date: '1 November 2026, 18:27',
    },
  },
  {
    id: 'contrast',
    index: '03',
    principle: 'Contrast',
    title: 'Between Two Worlds',
    description:
      'This photograph demonstrates the principle of contrast through the difference between the dimly lit train interior and the bright scenery outside the window. The contrast between the warm brown tones inside and the natural daylight outside creates a clear separation between the two environments. The window acts as a visual frame, drawing the viewer’s attention towards the cityscape while emphasizing the relationship between light and darkness.',
    alt: 'A warm brown train interior in shadow, a chrome grab pole catching the light, and through the window a sunlit platform, trees and a city skyline.',
    category: 'Travel',
    location: 'Kuala Lumpur, Malaysia',
    exif: {
      camera: 'Apple iPhone 14',
      lens: 'Ultra wide camera · 13 mm',
      aperture: 'f/2.4',
      shutter: '1/236 s',
      iso: 32,
      focal: '14 mm',
      date: '26 June 2026, 09:50',
    },
  },
  {
    id: 'emphasis',
    index: '04',
    principle: 'Emphasis',
    title: 'A Moment Above the Waves',
    description:
      'This photograph demonstrates the principle of emphasis through the red pedal boat positioned against the ocean and sunset background. Its distinctive red colour makes it stand out from the darker surroundings, establishing it as the dominant point of interest. The surrounding ocean waves and soft golden sky provide a contrasting background that further draws the viewer’s attention towards the boat.',
    alt: 'A red pedal boat resting beyond the surf line at dusk, its canopy the brightest thing in the frame against a pale gold sky and low banks of cloud, a second boat a dark shape at the right edge.',
    category: 'Seascape',
    location: 'Sabah coast, Malaysia',
    exif: {
      camera: 'Apple iPhone 14',
      lens: 'Main camera · 26 mm',
      aperture: 'f/1.5',
      shutter: '1/121 s',
      iso: 40,
      focal: '54 mm',
      exposure: '−0.5 EV',
      date: '30 November 2026, 18:12',
    },
  },
]

export const series: Series[] = [
  {
    id: 'principles',
    title: 'Exploration of the Principles of Photography',
    year: '2025 — 2026',
    summary:
      'Four photographs, four principles. Each frame here is a single exercise: one principle of art, found in one place, without a second idea competing for attention.',
    cover: 'variety',
    photographIds: photographs.map((p) => p.id),
  },
]

export const categories: Array<'All' | Category> = ['All', 'Seascape', 'Travel']
