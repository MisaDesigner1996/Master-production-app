export type ProductBadge = 'New' | 'In Stock' | 'Out of Stock' | 'Sale';

export interface Product {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  badge: ProductBadge;
  inStock: boolean;
  image: string;
  section: string;
}

export interface CategoryItem {
  id: string;
  name: string;
  image: string;
}

export interface PromoBannerSlide {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface BrandItem {
  id: string;
  name: string;
}

export const HERO_SLIDES: PromoBannerSlide[] = [
  {
    id: 'zotac-rtx-50',
    kicker: 'ZOTAC GAMING GEFORCE',
    title: 'Unleash the Beast!',
    subtitle: 'RTX 50 Series 5060 - 5060Ti - 5070 - 5070Ti - 5080',
    image: '/images/banner-main.png',
  },
  {
    id: 'mastermind-chairs-hero',
    kicker: 'MASTERMIND',
    title: 'Gaming Chairs',
    subtitle: 'Premium Quality',
    image: '/images/banner-chairs.png',
  },
];

export const NEW_ARRIVALS_PRODUCTS: Product[] = [
  {
    id: 'rx-9060-xt',
    name: 'PowerColor Reaper Radeon RX 9060 XT...',
    price: 'BD 254.900',
    numericPrice: 254.9,
    badge: 'New',
    inStock: true,
    image: '/images/prod-rx9060xt.png',
    section: 'New Arrivals',
  },
  {
    id: 'b650m-gaming',
    name: 'GIGABYTE B650M GAMING PLUS WIFI...',
    price: 'BD 59.900',
    numericPrice: 59.9,
    badge: 'In Stock',
    inStock: true,
    image: '/images/prod-b650m.png',
    section: 'New Arrivals',
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'application',
    name: 'application',
    image: '/images/cat-application.png',
  },
  {
    id: 'software',
    name: 'Software',
    image: '/images/cat-software.png',
  },
  {
    id: 'motherboards',
    name: 'Motherboards',
    image: '/images/cat-motherboards.png',
  },
  {
    id: 'clearance-sale',
    name: 'Clearance Sale',
    image: '/images/cat-clearance.png',
  },
];

export const KEYBOARD_PRODUCTS: Product[] = [
  {
    id: 'corsair-570x',
    name: 'Corsair Crystal Series 570X RGB Steel /...',
    price: 'BD 90.500',
    numericPrice: 90.5,
    badge: 'In Stock',
    inStock: true,
    image: '/images/prod-corsair-570x.png',
    section: 'Keyboards',
  },
  {
    id: 'corsair-4000d',
    name: 'Corsair iCUE 4000D RGB AIRFLOW Mid-Tower...',
    price: 'BD 74.900',
    numericPrice: 74.9,
    badge: 'In Stock',
    inStock: true,
    image: '/images/prod-corsair-4000d.png',
    section: 'Keyboards',
  },
];

export const CHAIRS_BANNER: PromoBannerSlide = {
  id: 'gaming-chairs-promo',
  kicker: 'MASTERMIND',
  title: 'Gaming Chairs',
  subtitle: 'Premium Quality',
  image: '/images/banner-chairs.png',
};

export const CHAIRS_TABLES_PRODUCTS: Product[] = [
  {
    id: 'eureka-rgb',
    name: 'Eureka Gaming General Series Spectrum RGB...',
    price: 'BD 94.900',
    numericPrice: 94.9,
    badge: 'Out of Stock',
    inStock: false,
    image: '/images/prod-eureka-desk.png',
    section: 'Gaming Chairs & Tables',
  },
  {
    id: 'scorpio-chair-v2',
    name: 'Mastermind Scorpio Gaming Chair V2,...',
    price: 'BD 159.900',
    numericPrice: 159.9,
    badge: 'Out of Stock',
    inStock: false,
    image: '/images/prod-scorpio-chair.png',
    section: 'Gaming Chairs & Tables',
  },
];

export const MOUSE_PRODUCTS: Product[] = [
  {
    id: 'aoc-gm500',
    name: 'AOC GM500 Gaming Mice 3 Button, 5000...',
    price: 'BD 10.500',
    numericPrice: 10.5,
    badge: 'In Stock',
    inStock: true,
    image: '/images/prod-aoc-gm500.png',
    section: 'Mouse',
  },
  {
    id: 'scorpio-mouse-rgb',
    name: 'Mastermind Scorpio RGB Mouse 16000 DPI...',
    price: 'BD 8.500',
    numericPrice: 8.5,
    badge: 'In Stock',
    inStock: true,
    image: '/images/prod-scorpio-mouse.png',
    section: 'Mouse',
  },
];

export const BRANDS: BrandItem[] = [
  { id: 'steelseries', name: 'SteelSeries' },
  { id: 'intel', name: 'Intel' },
  { id: 'asus', name: 'ASUS' },
];

export const ALL_PRODUCTS: Product[] = [
  ...NEW_ARRIVALS_PRODUCTS,
  ...KEYBOARD_PRODUCTS,
  ...CHAIRS_TABLES_PRODUCTS,
  ...MOUSE_PRODUCTS,
];
