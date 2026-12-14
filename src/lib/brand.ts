export type PageRoute = '/' | '/residential' | '/commercial' | '/contact';

export const BRAND_INFO = {
  name: 'Pavao Cleaning Solutions',
  shortName: 'Pavao',
  instagramHandle: '@pavao.cleaningsolutions',
  instagramProfileName: 'Pavao Cleaning Solutions | GTA',
  instagramUrl: 'https://www.instagram.com/pavao.cleaningsolutions/',
  phoneDisplay: '(647) 879-9672',
  phoneHref: 'tel:+16478799672',
  email: 'pavaocleaningsolutions@gmail.com',
  emailHref: 'mailto:pavaocleaningsolutions@gmail.com',
  serviceAreas: ['Mississauga, Ontario', 'Oakville, Ontario', 'Greater Toronto Area (GTA)'],
  services: [
    'Residential Cleaning',
    'Commercial Cleaning',
    'Pet-Friendly Cleaning',
    'Detail-Oriented Cleaning',
  ],
} as const;

export const PAGE_META: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Pavao Cleaning Solutions | Residential & Commercial Cleaning GTA',
    description:
      'Professional residential and commercial cleaning across Mississauga, Oakville, and the Greater Toronto Area. Detail-oriented, pet-friendly cleaning service.',
  },
  '/residential': {
    title: 'Residential Cleaning Mississauga & Oakville | Pavao Cleaning Solutions',
    description:
      'Detail-oriented, pet-friendly residential cleaning for homes in Mississauga, Oakville, and the GTA. Fresh, calm, welcoming spaces tailored with care.',
  },
  '/commercial': {
    title: 'Commercial Cleaning Mississauga, Oakville & GTA | Pavao Cleaning Solutions',
    description:
      'Professional commercial and office cleaning across Mississauga, Oakville, and the Greater Toronto Area. Immaculate workspaces that leave a lasting impression.',
  },
  '/contact': {
    title: 'Contact & Cleaning Booking Request | Pavao Cleaning Solutions GTA',
    description:
      'Request a residential or commercial cleaning booking in Mississauga, Oakville, or the GTA. Call (647) 879-9672 or submit our simple online request form.',
  },
};

export const BRAND_IMAGES = {
  heroHome: {
    src: '/src/assets/images/hero_bright_canadian_home_1797240727075.jpg',
    alt: 'Bright modern Canadian open-concept living room and marble kitchen in Oakville bathed in natural morning sunlight',
  },
  residentialKitchen: {
    src: '/src/assets/images/residential_kitchen_marble_1797240727339.jpg',
    alt: 'Immaculately clean luxury kitchen with white quartz island, deep forest green cabinetry, and fresh eucalyptus',
  },
  petFriendlyLiving: {
    src: '/src/assets/images/residential_pet_friendly_living_1797240728093.jpg',
    alt: 'Relaxed golden retriever resting on a spotless woven wool rug inside a sunlit modern Canadian living room',
  },
  residentialBath: {
    src: '/src/assets/images/residential_spa_bathroom_1797240729341.jpg',
    alt: 'Spotless modern spa-inspired bathroom with frameless glass shower, travertine vanity, and folded mint-sage towels',
  },
  commercialOffice: {
    src: '/src/assets/images/commercial_modern_office_1797240728916.jpg',
    alt: 'Pristine modern corporate office lobby and glass boardroom in Mississauga with polished stone floors and greenery',
  },
  detailCraft: {
    src: '/src/assets/images/detail_cleaning_craft_1797240730723.jpg',
    alt: 'Neatly folded mint-green and ivory microfiber cloths, minimalist glass bottles, wooden detail brush, and eucalyptus on travertine',
  },
} as const;
