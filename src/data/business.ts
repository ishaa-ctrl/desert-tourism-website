export interface ExperienceItem {
  id: string;
  title: string;
  category: 'desert' | 'city' | 'cruise';
  categoryLabel: string;
  shortDescription: string;
  longDescription: string;
  highlights: string[];
  image: string;
  serviceValue: string;
}

export interface SpecialExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  serviceValue: string;
}

export interface TravelServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  details: string[];
  iconName:
    | 'plane'
    | 'hotel'
    | 'passport'
    | 'suitcase'
    | 'shield'
    | 'car'
    | 'users';
  serviceValue: string;
}

export const BUSINESS_INFO = {
  name: 'Desert Tourism LLC',
  tagline: 'Your Journey, Our Passion!',
  heroKicker: 'Explore the UAE',
  heroHeadlinePrefix: 'Adventures That Stay',
  heroHeadlineAccent: 'In Your Heart',
  heroDescription:
    'From golden deserts to iconic landmarks — we bring you unforgettable journeys filled with adventure, culture and memories.',
  logo: '/static/assets/desert-tourism-logo.png',
  officePhone: '+971 6 563 6456',
  officePhoneHref: 'tel:+97165636456',
  mobilePhone: '+971 50 266 9717',
  mobilePhoneHref: 'tel:+971502669717',
  whatsappHref: 'https://wa.me/971502669717',
  whatsappNumber: '971502669717',
  email: 'info@desertshj.com',
  emailHref: 'mailto:info@desertshj.com',
  address:
    'Shop No. 12, Al Mansoor Building, Behind Al Ansari Exchange, Umm Al Tharafa Street, Rolla, Sharjah, UAE',
  shortAddress: 'Shop No. 12, Al Mansoor Building, Rolla, Sharjah, UAE',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Shop%20No%2012%20Al%20Mansoor%20Building%20Behind%20Al%20Ansari%20Exchange%20Umm%20Al%20Tharafa%20Street%20Rolla%20Sharjah%20UAE',
  socials: {
    facebook: 'https://www.facebook.com/share/14kYcKGstUQ/?mibextid=wwXIfr',
    instagram:
      'https://www.instagram.com/desert_tourism_llc?igsi=MTF1emM2cHJuMHJkcA==',
    youtube: 'https://youtu.be/V197-7VZaoo?si=t8eZ0OlMg3r1NFgA',
  },
  copyright: '© 2026 Desert Tourism LLC. All Rights Reserved.',
  footerTagline: 'Your trusted travel partner for unforgettable UAE journeys.',
  footerNote: 'Let’s make your next journey unforgettable.',
};

export const TRUST_PILLARS = [
  {
    title: '17+ Years',
    subtitle: 'of Experience',
    icon: 'medal' as const,
  },
  {
    title: 'Well Maintained',
    subtitle: '4x4 Vehicles',
    icon: 'car' as const,
  },
  {
    title: 'Professional &',
    subtitle: 'Friendly Team',
    icon: 'users' as const,
  },
  {
    title: 'Best Service &',
    subtitle: 'Support',
    icon: 'headset' as const,
  },
  {
    title: 'Customizable',
    subtitle: 'Packages',
    icon: 'sliders' as const,
  },
];

export const ABOUT_POINTS = [
  'Sharjah-based tourism service',
  'Desert and UAE experiences',
  'Flexible tour enquiries',
  'Friendly customer support',
];

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=2000&q=90';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'desert-safari',
    title: 'Desert Safari',
    category: 'desert',
    categoryLabel: 'Desert Adventure',
    shortDescription: 'Dune bashing, camel ride, BBQ dinner & more.',
    longDescription:
      'Experience the golden dunes of the UAE in well-maintained 4x4 vehicles, followed by traditional camp hospitality, camel rides, live entertainment, and a freshly prepared BBQ dinner under the desert sky.',
    highlights: [
      '4x4 Dune Bashing',
      'Camel Ride & Sandboarding',
      'Traditional Desert Camp',
      'BBQ Dinner & Live Shows',
    ],
    image: '/static/assets/desert-safari.jpeg',
    serviceValue: 'Desert Safari',
  },
  {
    id: 'dune-bashing',
    title: 'Dune Bashing',
    category: 'desert',
    categoryLabel: 'Desert Adventure',
    shortDescription: 'Feel the thrill with our powerful desert rides.',
    longDescription:
      'Navigate sweeping red-gold sand dunes with experienced desert drivers in well-maintained 4x4 vehicles, tailored for comfort, safety, and unforgettable desert photography stops.',
    highlights: [
      'Experienced Desert Drivers',
      'Well-Maintained 4x4 Fleet',
      'Sunset Photo Stops',
      'Flexible Timing Options',
    ],
    image: '/static/assets/dune-bashing.jpeg',
    serviceValue: 'Dune Bashing',
  },
  {
    id: 'dubai-city-tour',
    title: 'Dubai City Tour',
    category: 'city',
    categoryLabel: 'City & Culture',
    shortDescription: 'Explore iconic landmarks and modern marvels.',
    longDescription:
      'Discover Dubai’s remarkable contrast between historic heritage districts and world-famous modern skylines, curated for visitors, families, and groups.',
    highlights: [
      'Iconic Landmarks',
      'Heritage & Modern Districts',
      'Comfortable Transfers',
      'Private or Group Options',
    ],
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    serviceValue: 'Dubai City Tour',
  },
  {
    id: 'abu-dhabi-tour',
    title: 'Abu Dhabi Tour',
    category: 'city',
    categoryLabel: 'City & Culture',
    shortDescription: "Visit the capital's top attractions and landmarks.",
    longDescription:
      'Journey to the UAE capital to experience architectural grandeur, waterfront boulevards, and cultural landmarks with convenient pickup and drop-off.',
    highlights: [
      'Capital City Landmarks',
      'Cultural Attractions',
      'Convenient Pick-up & Drop-off',
      'Customizable Itinerary',
    ],
    image: '/static/assets/abu-dhabi.jpeg',
    serviceValue: 'Abu Dhabi Tour',
  },
  {
    id: 'uae-excursions',
    title: 'UAE Excursions',
    category: 'city',
    categoryLabel: 'Regional Discovery',
    shortDescription: 'Discover more wonders across the UAE.',
    longDescription:
      'Explore scenic coastlines, mountain vistas, and cultural destinations across the Emirates with flexible packages designed around your schedule.',
    highlights: [
      'Multi-Emirate Sightseeing',
      'Family & Group Friendly',
      'Tailored Day Trips',
      'Dedicated Support',
    ],
    image: '/static/assets/uae-excursion.jpeg',
    serviceValue: 'UAE Excursion',
  },
];

export const SPECIAL_EXPERIENCES: SpecialExperienceItem[] = [
  {
    id: 'desert-camp',
    title: 'Desert Camp',
    subtitle: 'Authentic Arabian hospitality in a serene desert setting',
    image: '/static/assets/desert-camp.jpeg',
    serviceValue: 'Desert Safari',
  },
  {
    id: 'live-entertainment',
    title: 'Live Entertainment',
    subtitle: 'Captivating traditional performances under the evening sky',
    image: '/static/assets/live-entertainment.jpeg',
    serviceValue: 'Desert Safari',
  },
  {
    id: 'dhow-cruise',
    title: 'Dhow Cruise',
    subtitle: 'Relaxing evening cruises with scenic waterfront views',
    image: '/static/assets/dhow-cruise.jpeg',
    serviceValue: 'UAE Excursion',
  },
  {
    id: 'camel-ride',
    title: 'Camel Ride',
    subtitle: 'Timeless desert travel across golden dunes at sunset',
    image: '/static/assets/camel-ride.jpeg',
    serviceValue: 'Desert Safari',
  },
];

export const TRAVEL_SERVICES: TravelServiceItem[] = [
  {
    id: 'flight-tickets',
    title: 'Flight Tickets',
    shortDescription:
      'Convenient domestic and international flight bookings tailored to your travel dates and budget.',
    details: [
      'Route & fare assistance',
      'Family & group bookings',
      'Flexible schedule options',
    ],
    iconName: 'plane',
    serviceValue: 'Flight Tickets',
  },
  {
    id: 'hotel-bookings',
    title: 'Hotel Bookings',
    shortDescription:
      'Curated stays across the UAE and beyond — from city-center hotels to beachfront resorts.',
    details: [
      'Sharjah, Dubai & Abu Dhabi stays',
      'Options for every budget',
      'Seamless check-in coordination',
    ],
    iconName: 'hotel',
    serviceValue: 'Hotel Bookings',
  },
  {
    id: 'visa-services',
    title: 'Visa Services',
    shortDescription:
      'Straightforward tourist visa assistance with clear guidance from enquiry to approval.',
    details: [
      'Clear document checklist',
      'Responsive status updates',
      'Individual & family applications',
    ],
    iconName: 'passport',
    serviceValue: 'Visa Services',
  },
  {
    id: 'holiday-packages',
    title: 'Holiday Packages',
    shortDescription:
      'Complete, customizable holiday itineraries combining stays, tours, and transfers.',
    details: [
      'Tailored day-by-day plans',
      'Family & group packages',
      'End-to-end coordination',
    ],
    iconName: 'suitcase',
    serviceValue: 'Holiday Packages',
  },
  {
    id: 'travel-insurance',
    title: 'Travel Insurance',
    shortDescription:
      'Dependable travel protection options for peace of mind throughout your journey.',
    details: [
      'Trip & medical coverage options',
      'Quick policy assistance',
      'Individual & family plans',
    ],
    iconName: 'shield',
    serviceValue: 'Travel Insurance',
  },
  {
    id: 'airport-transfers',
    title: 'Airport Transfers',
    shortDescription:
      'Punctual, comfortable pick-up and drop-off services to and from UAE airports.',
    details: [
      'Well-maintained vehicles',
      'Reliable meet & assist',
      'Private & group transfers',
    ],
    iconName: 'car',
    serviceValue: 'Airport Transfers',
  },
  {
    id: 'private-group-tours',
    title: 'Private & Group Tours',
    shortDescription:
      'Bespoke experiences for families, tour groups, and corporate travel teams.',
    details: [
      'Family trips & celebrations',
      'Corporate travel itineraries',
      'Dedicated tour coordination',
    ],
    iconName: 'users',
    serviceValue: 'Private & Group Tours',
  },
];

export const AUDIENCE_CHIPS = [
  'Family Trips',
  'Group Tours',
  'Corporate Travel',
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'Desert Safari',
  'Dune Bashing',
  'Dubai City Tour',
  'Abu Dhabi Tour',
  'UAE Excursion',
  'Flight Tickets',
  'Hotel Bookings',
  'Visa Services',
  'Holiday Packages',
  'Travel Insurance',
  'Airport Transfers',
  'Private & Group Tours',
];
