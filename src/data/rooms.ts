/**
 * Room data for NIKAR Training Center
 *
 * Contains all 4 training rooms with features and specifications.
 */

export interface RoomFeatures {
  smartTV: boolean;
  tvScreen: boolean;
  flipchart: boolean;
  wifi: boolean;
  extraTrainingSpace: boolean;
  terraceAccess: boolean;
  barrierFree: boolean;
  airConditioning: boolean;
  audioSystem: boolean;
}

export interface Room {
  id: string;
  name: { sk: string; en: string };
  floor: number;
  /** Brand swatch color – backgrounds, borders, decorative accents. */
  color: string;
  /**
   * Darker shade of `color` for text on white/#f5f5f5 and as a background
   * behind white text (WCAG AA ≥ 4.5:1 for both).
   */
  textColor: string;
  size: number;
  capacity: string;
  features: RoomFeatures;
  images: string[];
}

export const rooms: Room[] = [
  {
    id: 'brown-101',
    name: { sk: 'Hnedá 101', en: 'Brown 101' },
    floor: 1,
    color: '#8B4513',
    textColor: '#8B4513',
    size: 56,
    capacity: '12-20',
    features: {
      smartTV: false,
      tvScreen: true,
      flipchart: true,
      wifi: true,
      extraTrainingSpace: true,
      terraceAccess: false,
      barrierFree: true,
      airConditioning: true,
      audioSystem: true
    },
    images: [
      '/images/hneda1.webp',
      '/images/hneda2.webp',
      '/images/hneda3.webp',
      '/images/floorplan1.webp'
    ]
  },
  {
    id: 'green-102',
    name: { sk: 'Zelená 102', en: 'Green 102' },
    floor: 1,
    color: '#228B22',
    textColor: '#1F7F1F',
    size: 42,
    capacity: '12',
    features: {
      smartTV: false,
      tvScreen: true,
      flipchart: true,
      wifi: true,
      extraTrainingSpace: true,
      terraceAccess: false,
      barrierFree: true,
      airConditioning: true,
      audioSystem: true
    },
    images: [
      '/images/zelena1.webp',
      '/images/zelena2.webp',
      '/images/zelena3.webp',
      '/images/floorplan1.webp'
    ]
  },
  {
    id: 'yellow-201',
    name: { sk: 'Žltá 201', en: 'Yellow 201' },
    floor: 2,
    color: '#DAA520',
    textColor: '#8A6814',
    size: 56,
    capacity: '12-20',
    features: {
      smartTV: false,
      tvScreen: true,
      flipchart: true,
      wifi: true,
      extraTrainingSpace: true,
      terraceAccess: true,
      barrierFree: false,
      airConditioning: true,
      audioSystem: true
    },
    images: [
      '/images/zlta1.webp',
      '/images/zlta2.webp',
      '/images/zlta3.webp',
      '/images/floorplan2.webp'
    ]
  },
  {
    id: 'blue-202',
    name: { sk: 'Modrá 202', en: 'Blue 202' },
    floor: 2,
    color: '#4169E1',
    textColor: '#3D66E0',
    size: 42,
    capacity: '12',
    features: {
      smartTV: true,
      tvScreen: true,
      flipchart: true,
      wifi: true,
      extraTrainingSpace: true,
      terraceAccess: false,
      barrierFree: false,
      airConditioning: true,
      audioSystem: true
    },
    images: [
      '/images/modra1.webp',
      '/images/modra2.webp',
      '/images/modra3.webp',
      '/images/floorplan2.webp'

    ]
  }
];

export const featureKeys: (keyof RoomFeatures)[] = [
  'smartTV',
  'tvScreen',
  'flipchart',
  'wifi',
  'extraTrainingSpace',
  'terraceAccess',
  'barrierFree',
  'airConditioning',
  'audioSystem'
];
