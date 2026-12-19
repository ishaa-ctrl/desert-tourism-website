export interface SeoSectionBlock {
  heading: string;
  body: string;
  points?: string[];
}

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export interface SeoRelatedLink {
  label: string;
  to: string;
  description: string;
}

export interface SeoLandingConfig {
  slug: string;
  breadcrumb: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
  heroImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  serviceName: string;
  ctaServiceValue: string;
  sections: SeoSectionBlock[];
  faqs: SeoFaqItem[];
  relatedLinks: SeoRelatedLink[];
}

export const SEO_PAGES: Record<string, SeoLandingConfig> = {
  '/desert-safari-dubai': {
    slug: '/desert-safari-dubai',
    breadcrumb: 'Desert Safari Dubai & Sharjah',
    title:
      'Desert Safari Dubai, Sharjah & UAE | 4x4 Dune Bashing & Camp — Desert Tourism LLC',
    description:
      'Book Desert Safari in Dubai, Sharjah, and across the UAE with Desert Tourism LLC. Enjoy 4x4 dune bashing, camel rides, live entertainment, desert camp hospitality, and BBQ dinner.',
    eyebrow: 'Desert Safari Dubai • Sharjah • UAE',
    h1: 'Desert Safari in Dubai, Sharjah & Across the UAE',
    intro:
      'Experience the golden dunes of the Emirates with Desert Tourism LLC. With 17+ years of UAE tourism experience and well-maintained 4x4 vehicles, we arrange memorable desert safaris for visitors, residents, families, and groups.',
    heroImage: '/static/assets/desert-safari.jpeg',
    heroImageAlt:
      'Golden sand dunes and desert camp during a UAE desert safari at sunset',
    secondaryImage: '/static/assets/dune-bashing.jpeg',
    secondaryImageAlt:
      '4x4 vehicle driving across desert sand dunes during dune bashing in the UAE',
    serviceName: 'Desert Safari & Dune Bashing',
    ctaServiceValue: 'Desert Safari',
    sections: [
      {
        heading: 'What to Expect on Your UAE Desert Safari',
        body: 'Our desert safari experiences combine thrilling 4x4 dune bashing with relaxing traditional camp hospitality. Whether you are departing from Sharjah, Dubai, or nearby Emirates, our friendly team coordinates your trip from enquiry to drop-off.',
        points: [
          '4x4 Dune Bashing in well-maintained vehicles',
          'Sunset photo stops across the desert dunes',
          'Camel rides and traditional desert camp atmosphere',
          'Live entertainment and freshly prepared BBQ dinner',
        ],
      },
      {
        heading: 'Desert Safari Sharjah & Dubai — Flexible Packages',
        body: 'As a Sharjah-based travel agency in Rolla, Desert Tourism LLC makes it easy to plan solo, family, group, or corporate desert outings. Tell us your preferred date, group size, and pick-up area so we can recommend the right desert safari or dedicated dune bashing option.',
        points: [
          'Customizable packages for families, groups & corporate travel',
          'Straightforward support via WhatsApp, phone, or our Sharjah office',
          'Safe & comfortable rides with a professional, friendly team',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I book a Desert Safari from Sharjah or Dubai?',
        answer:
          'You can send an enquiry directly on WhatsApp (+971 50 266 9717), call our Sharjah office (+971 6 563 6456), or submit the trip enquiry form on our Contact Us page with your preferred date and group size.',
      },
      {
        question: 'What activities are part of the Desert Safari experience?',
        answer:
          'Our desert safari includes dune bashing in well-maintained 4x4 vehicles, camel rides, desert camp access, live entertainment, and BBQ dinner.',
      },
      {
        question: 'Can you arrange private or group desert safaris?',
        answer:
          'Yes. We offer customizable packages for family trips, group tours, and corporate travel.',
      },
    ],
    relatedLinks: [
      {
        label: 'Explore All UAE Experiences',
        to: '/experiences',
        description: 'View Dune Bashing, Dubai City Tour, Abu Dhabi Tour, and Dhow Cruises.',
      },
      {
        label: 'UAE & Dubai Tour Packages',
        to: '/uae-tour-packages',
        description: 'Combine desert safaris with city tours, stays, and transfers.',
      },
      {
        label: 'Holiday Tours UAE',
        to: '/holiday-tours-uae',
        description: 'Plan complete UAE sightseeing and multi-day itineraries.',
      },
    ],
  },

  '/holiday-tours-uae': {
    slug: '/holiday-tours-uae',
    breadcrumb: 'Holiday Tours UAE',
    title:
      'Holiday Tours & Holiday Packages UAE | Dubai, Abu Dhabi & Sharjah — Desert Tourism LLC',
    description:
      'Plan Holiday Tours and Holiday Packages in the UAE with Desert Tourism LLC. Guided Dubai City Tours, Abu Dhabi Tours, Desert Safaris, hotel bookings, flights, and transfers.',
    eyebrow: 'Holiday Tours & Packages UAE',
    h1: 'Holiday Tours & Customizable Holiday Packages in the UAE',
    intro:
      'From iconic skylines in Dubai and cultural landmarks in Abu Dhabi to scenic excursions across the Emirates, Desert Tourism LLC plans comfortable, well-organized UAE holidays.',
    heroImage: '/static/assets/abu-dhabi.jpeg',
    heroImageAlt:
      'Abu Dhabi architectural landmarks and waterfront during a UAE holiday tour',
    secondaryImage: '/static/assets/dhow-cruise.jpeg',
    secondaryImageAlt:
      'Traditional wooden dhow cruise sailing along UAE waterfront at dusk',
    serviceName: 'Holiday Tours & Packages UAE',
    ctaServiceValue: 'Holiday Packages',
    sections: [
      {
        heading: 'Complete Holiday Planning Under One Roof',
        body: 'We take care of every part of your journey so you can focus on enjoying the UAE. Whether you are visiting for a short break or a family vacation, we coordinate tours, stays, flights, and transfers seamlessly.',
        points: [
          'Dubai City Tours & Abu Dhabi Tours',
          'Desert Safari, Dhow Cruise & UAE Excursions',
          'Flight Tickets, Hotel Bookings & Airport Transfers',
          'Travel Insurance & Private / Group Tour coordination',
        ],
      },
      {
        heading: 'Designed for Families, Groups & Corporate Travel',
        body: 'Every traveller has different priorities. Our Sharjah team helps you build a flexible itinerary—combining city sightseeing, desert evenings, and comfortable transportation tailored to your schedule.',
        points: [
          '17+ years of UAE tourism experience',
          'Customizable packages with clear, friendly support',
          'Local assistance from our Rolla, Sharjah office',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I customize a UAE holiday package with flights and hotels?',
        answer:
          'Yes. Desert Tourism LLC provides flight tickets, hotel bookings, airport transfers, and customizable holiday packages tailored to your dates and preferences.',
      },
      {
        question: 'Which Emirates can we visit on UAE holiday tours?',
        answer:
          'We arrange Dubai City Tours, Abu Dhabi Tours, Sharjah-based excursions, Desert Safaris, Dhow Cruises, and broader UAE Excursions.',
      },
      {
        question: 'How quickly can I discuss a holiday itinerary?',
        answer:
          'Reach out via WhatsApp at +971 50 266 9717 or through our Contact Us page for prompt assistance from our team.',
      },
    ],
    relatedLinks: [
      {
        label: 'View Travel Services',
        to: '/services',
        description: 'See flights, hotel bookings, visas, insurance, and airport transfers.',
      },
      {
        label: 'UAE Visit Visa Services',
        to: '/uae-visit-visa',
        description: 'Get straightforward assistance for your UAE visit visa enquiry.',
      },
      {
        label: 'Desert Safari Dubai & Sharjah',
        to: '/desert-safari-dubai',
        description: 'Add a 4x4 desert safari and BBQ dinner to your holiday.',
      },
    ],
  },

  '/uae-visit-visa': {
    slug: '/uae-visit-visa',
    breadcrumb: 'UAE Visit Visa',
    title:
      'UAE Visit Visa Assistance | Travel Agency Sharjah — Desert Tourism LLC',
    description:
      'Looking for Visit Visa UAE support? Desert Tourism LLC in Rolla, Sharjah offers straightforward UAE visit visa assistance for individuals, families, and travellers.',
    eyebrow: 'Visit Visa UAE • Sharjah Support',
    h1: 'UAE Visit Visa Assistance with Straightforward Support',
    intro:
      'Planning a trip to the Emirates? Desert Tourism LLC in Rolla, Sharjah provides clear, friendly UAE visit visa assistance from initial enquiry through your travel arrangements.',
    heroImage: '/static/assets/uae-excursion.jpeg',
    heroImageAlt:
      'Scenic UAE destination welcoming international visitors and families',
    secondaryImage: '/static/assets/desert-camp.jpeg',
    secondaryImageAlt:
      'Traditional Arabian desert camp hospitality in the United Arab Emirates',
    serviceName: 'UAE Visit Visa Services',
    ctaServiceValue: 'Visa Services',
    sections: [
      {
        heading: 'How Our Sharjah Travel Agency Helps with UAE Visit Visas',
        body: 'Navigating travel paperwork is much easier with a responsive local team. At Desert Tourism LLC, we guide visitors and residents sponsoring family or guests with clear communication and practical support.',
        points: [
          'Clear guidance on required travel documents',
          'Support for individual and family visit enquiries',
          'Responsive updates via WhatsApp, phone, or in-person at our Sharjah office',
        ],
      },
      {
        heading: 'Pair Your Visit Visa with Flights, Hotels & Transfers',
        body: 'Beyond visa services, our team can coordinate your flight tickets, hotel bookings, travel insurance, and airport transfers so every step of your arrival in the UAE is smooth.',
        points: [
          'Flight Tickets & Hotel Bookings',
          'Travel Insurance & Airport Transfers',
          'Optional Dubai, Abu Dhabi & Desert Safari tours during your stay',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I start a UAE Visit Visa enquiry?',
        answer:
          'Contact our team directly on WhatsApp (+971 50 266 9717), call +971 6 563 6456, email info@desertshj.com, or visit our office in Rolla, Sharjah so we can share the current requirements for your travel plans.',
      },
      {
        question: 'Can you help with flights and hotel bookings alongside a visit visa?',
        answer:
          'Yes. We offer flight tickets, hotel bookings, travel insurance, airport transfers, and UAE tour packages alongside our visa services.',
      },
      {
        question: 'Where is Desert Tourism LLC located?',
        answer:
          'We are located at Shop No. 12, Al Mansoor Building, Behind Al Ansari Exchange, Umm Al Tharafa Street, Rolla, Sharjah, UAE.',
      },
    ],
    relatedLinks: [
      {
        label: 'All Travel Services',
        to: '/services',
        description: 'Flights, hotel bookings, travel insurance, and airport transfers.',
      },
      {
        label: 'UAE & Dubai Tour Packages',
        to: '/uae-tour-packages',
        description: 'Explore customizable tour packages for your UAE visit.',
      },
      {
        label: 'About Desert Tourism LLC',
        to: '/about',
        description: 'Learn about our 17+ years of service in Sharjah.',
      },
    ],
  },

  '/uae-tour-packages': {
    slug: '/uae-tour-packages',
    breadcrumb: 'UAE & Dubai Tour Packages',
    title:
      'UAE Tour Packages & Dubai Tour Packages | Travel Agency Sharjah — Desert Tourism LLC',
    description:
      'Discover customizable UAE Tour Packages and Dubai Tour Packages from Desert Tourism LLC, a trusted travel agency in Rolla, Sharjah with 17+ years of experience.',
    eyebrow: 'UAE & Dubai Tour Packages • Travel Agency Sharjah',
    h1: 'UAE & Dubai Tour Packages by a Trusted Sharjah Travel Agency',
    intro:
      'Whether you are searching for Dubai tour packages, Abu Dhabi sightseeing, or a complete UAE itinerary, Desert Tourism LLC delivers reliable, customizable packages backed by 17+ years of experience.',
    heroImage:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=85',
    heroImageAlt:
      'Dubai skyline and iconic landmarks featured in UAE and Dubai tour packages',
    secondaryImage: '/static/assets/camel-ride.jpeg',
    secondaryImageAlt:
      'Camel ride across golden UAE desert dunes included in tour packages',
    serviceName: 'UAE & Dubai Tour Packages',
    ctaServiceValue: 'Holiday Packages',
    sections: [
      {
        heading: 'Dubai Tour Packages & Multi-Emirate Itineraries',
        body: 'Experience the best of Dubai and the wider UAE without the stress of coordinating separate bookings. Choose from signature experiences or let us tailor a package around your dates and interests.',
        points: [
          'Dubai City Tour — iconic landmarks and modern marvels',
          'Abu Dhabi Tour — visit the capital’s top attractions',
          'Desert Safari & Dune Bashing with BBQ dinner',
          'Dhow Cruise, Live Entertainment & UAE Excursions',
        ],
      },
      {
        heading: 'Why Book with Our Travel Agency in Sharjah?',
        body: 'Based in Rolla, Sharjah, Desert Tourism LLC serves both international visitors and UAE residents with personal service, well-maintained 4x4 vehicles, and end-to-end travel support.',
        points: [
          '17+ Years of Experience in UAE tourism',
          'Private & Group Tours for families and corporate teams',
          'Complete support: visas, flights, hotels, insurance & transfers',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I combine a Dubai City Tour with an Abu Dhabi Tour and Desert Safari?',
        answer:
          'Yes. Our packages are customizable, so you can combine Dubai City Tours, Abu Dhabi Tours, Desert Safaris, and Dhow Cruises into one itinerary.',
      },
      {
        question: 'Do you serve customers outside Sharjah?',
        answer:
          'Yes. While our office is in Rolla, Sharjah, we organize tours and transfers across Dubai, Abu Dhabi, and the wider UAE.',
      },
      {
        question: 'How do I request a custom UAE tour package?',
        answer:
          'Use our Contact Us form or message us on WhatsApp (+971 50 266 9717) with your travel dates, number of people, and preferred experiences.',
      },
    ],
    relatedLinks: [
      {
        label: 'Desert Safari Dubai & Sharjah',
        to: '/desert-safari-dubai',
        description: '4x4 dune bashing, camel rides, and evening desert camp.',
      },
      {
        label: 'Holiday Tours UAE',
        to: '/holiday-tours-uae',
        description: 'Full holiday planning with flights, hotels, and sightseeing.',
      },
      {
        label: 'Contact Our Sharjah Office',
        to: '/contact',
        description: 'Send a WhatsApp enquiry or visit us in Rolla, Sharjah.',
      },
    ],
  },
};
