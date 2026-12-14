export interface ParisTour {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  district: string;
  duration: string;
  price: string;
  image: string;
  alt: string;
}

export interface ParisTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  city: string;
  tripFocus: string;
  portrait?: string;
  initials: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface ExperiencePillar {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  column: 'left' | 'right';
}

export const PARIS_TOURS: ParisTour[] = [
  {
    id: 'louvre-afterhours',
    index: '01',
    category: 'Private Heritage',
    title: 'After-Hours Museum Gallery Walk',
    description:
      'Step inside quiet marble sculpture halls after public closing with a private art historian.',
    district: 'Central Paris',
    duration: '2.5 hrs',
    price: '$520 / guest',
    image: '/src/assets/images/tour_louvre_afterhours_1797266561932.jpg',
    alt: 'Illuminated marble sculptures inside a quiet Paris museum gallery at night',
  },
  {
    id: 'seine-river-cruise',
    index: '02',
    category: 'River Charter',
    title: 'Twilight River Cruise on the Seine',
    description:
      'Glide past illuminated stone bridges aboard a classic wooden boat with evening refreshments.',
    district: 'Riverfront',
    duration: '2 hrs',
    price: '$690 / charter',
    image: '/src/assets/images/tour_seine_yacht_1797266562149.jpg',
    alt: 'Classic wooden boat cruising along the Seine River in Paris at twilight',
  },
  {
    id: 'historic-courtyards',
    index: '03',
    category: 'Food & Quarter',
    title: 'Historic Courtyards & Bakery Walk',
    description:
      'Explore hidden stone courtyards, artisan pastry kitchens, and neighborhood coffee houses.',
    district: 'Old Quarter',
    duration: '3 hrs',
    price: '$240 / guest',
    image: '/src/assets/images/tour_marais_cafe_1797266561331.jpg',
    alt: 'Evening cafe terrace with warm string lights inside a historic Paris stone courtyard',
  },
  {
    id: 'hilltop-dusk',
    index: '04',
    category: 'Evening Walk',
    title: 'Hilltop Lanes & Sunset Viewpoint',
    description:
      'Stroll quiet cobblestone streets up to panoramic hilltop views as city streetlamps light up.',
    district: 'Northern Hill',
    duration: '2.5 hrs',
    price: '$210 / guest',
    image: '/src/assets/images/tour_montmartre_streets_1797266563085.jpg',
    alt: 'Wet cobblestone street in Paris at dusk glowing under vintage streetlamps',
  },
];

export const PARIS_TESTIMONIALS: ParisTestimonial[] = [
  {
    id: 'claire-bennett',
    quote:
      'Our private evening walk through the museum sculpture wing followed by a wooden river boat pickup felt effortless from the moment we landed.',
    author: 'Claire Bennett',
    role: 'Architectural Director',
    city: 'London',
    tripFocus: '4-Day Art & Architecture Trip',
    portrait: '/src/assets/images/guest_portrait_claire_1797266563943.jpg',
    initials: 'CB',
    metrics: [
      { value: '42+', label: 'Private Heritage Venues' },
      { value: '98.6%', label: 'Guest Satisfaction' },
      { value: '1,420', label: 'Itineraries Planned' },
    ],
  },
  {
    id: 'henry-lawson',
    quote:
      'Four days exploring historic neighborhoods with hidden dinner tables we never would have found on our own, paced so every afternoon felt relaxed.',
    author: 'Henry Lawson',
    role: 'Travel Editor',
    city: 'Chicago',
    tripFocus: 'Left Bank Food & Wine Tour',
    initials: 'HL',
    metrics: [
      { value: '18', label: 'Partner Restaurants' },
      { value: '4.96/5', label: 'Verified Trip Rating' },
      { value: '24/7', label: 'Paris Host Line' },
    ],
  },
  {
    id: 'maya-brooks',
    quote:
      'From smooth airport transfers to early-morning hilltop walks, every transition was punctual, quiet, and matched to our own pace.',
    author: 'Maya Brooks',
    role: 'Gallery Curator',
    city: 'New York',
    tripFocus: 'Private Museum & River Week',
    initials: 'MB',
    metrics: [
      { value: '20', label: 'City Districts Covered' },
      { value: '15 min', label: 'Host Response Time' },
      { value: '94%', label: 'Returning Travelers' },
    ],
  },
];

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    id: 'curated-routes',
    index: '01',
    kicker: 'Local Historians',
    title: 'Curated City Routes',
    description:
      'Handpicked covered walkways, quiet courtyards, and riverside bookshops mapped for easy exploration.',
    column: 'left',
  },
  {
    id: 'flexible-pacing',
    index: '02',
    kicker: 'Tailored Pace',
    title: 'Flexible Daily Pacing',
    description:
      'Thoughtfully timed schedules balancing must-see landmarks with unhurried moments at neighborhood cafes.',
    column: 'left',
  },
  {
    id: 'dedicated-concierge',
    index: '03',
    kicker: 'Personal Support',
    title: 'Dedicated Travel Host',
    description:
      'Personal local support before and during your stay to handle dining tables, tickets, and private cars.',
    column: 'right',
  },
  {
    id: 'priority-entry',
    index: '04',
    kicker: 'Zero Queues',
    title: 'Seamless Bookings',
    description:
      'Priority museum slots and confirmed reservations arranged ahead of arrival so every day flows smoothly.',
    column: 'right',
  },
];
