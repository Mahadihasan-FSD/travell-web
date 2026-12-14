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
  staggered?: boolean;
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
    title: 'After-Hours Louvre & Richelieu Wing',
    description:
      'Step past velvet ropes after public closing for a silent, art-historian-led walk through classical sculpture galleries.',
    district: '1st Arrondissement',
    duration: '2.5 hrs',
    price: '€480 / guest',
    image: '/src/assets/images/tour_louvre_afterhours_1797266561932.jpg',
    alt: 'Illuminated marble sculptures inside a quiet Parisian museum gallery at night',
  },
  {
    id: 'seine-riva-cruise',
    index: '02',
    category: 'River Charter',
    title: 'Twilight Riva Cruise on the Seine',
    description:
      'Glide beneath Pont Alexandre III aboard a private varnished mahogany runabout with chilled vintage Champagne.',
    district: '7th Arrondissement',
    duration: '2 hrs',
    price: '€640 / charter',
    image: '/src/assets/images/tour_seine_yacht_1797266562149.jpg',
    alt: 'Classic wooden Riva boat cruising along the Seine River in Paris at twilight',
    staggered: true,
  },
  {
    id: 'marais-courtyards',
    index: '03',
    category: 'Culinary & Quarter',
    title: 'Le Marais Courtyards & Patisserie',
    description:
      'Explore hidden 17th-century hôtels particuliers, artisan viennoiserie ovens, and tucked-away courtyard cafés.',
    district: '3rd & 4th Arr.',
    duration: '3 hrs',
    price: '€220 / guest',
    image: '/src/assets/images/tour_marais_cafe_1797266561331.jpg',
    alt: 'Evening bistro terrace with warm string lights inside a stone courtyard in Le Marais',
  },
  {
    id: 'montmartre-dusk',
    index: '04',
    category: 'Evening Walk',
    title: 'Montmartre Dusk & Clos Vineyard',
    description:
      'Trace quiet cobblestone lanes from Rue de l’Abreuvoir to the hillside vineyard as Paris streetlamps flicker on.',
    district: '18th Arrondissement',
    duration: '2.5 hrs',
    price: '€195 / guest',
    image: '/src/assets/images/tour_montmartre_streets_1797266563085.jpg',
    alt: 'Wet cobblestone street in Montmartre at dusk glowing under vintage streetlamps',
    staggered: true,
  },
];

export const PARIS_TESTIMONIALS: ParisTestimonial[] = [
  {
    id: 'claire-moreau',
    quote:
      'Our private evening walk through the Louvre’s sculpture wing followed by a mahogany Riva pickup at Pont des Arts felt effortless from touchdown at Le Bourget.',
    author: 'Claire Moreau',
    role: 'Architectural Director',
    city: 'London',
    tripFocus: '4-Day Art & Architecture Stay',
    portrait: '/src/assets/images/guest_portrait_claire_1797266563943.jpg',
    initials: 'CM',
    metrics: [
      { value: '42+', label: 'Private Heritage Keys' },
      { value: '98.6%', label: 'Guest Satisfaction' },
      { value: '1,420', label: 'Itineraries Curated' },
    ],
  },
  {
    id: 'henrik-lindqvist',
    quote:
      'Four days across Le Marais and Saint-Germain with chef’s-counter tables we could never have secured on our own, paced so every afternoon left room to wander.',
    author: 'Henrik Lindqvist',
    role: 'Culinary Publisher',
    city: 'Stockholm',
    tripFocus: 'Left Bank Gastronomy Tour',
    initials: 'HL',
    metrics: [
      { value: '18', label: 'Michelin & Bistro Houses' },
      { value: '4.96/5', label: 'Verified Trip Rating' },
      { value: '24/7', label: 'Paris Host Line' },
    ],
  },
  {
    id: 'maya-takahashi',
    quote:
      'From tarmac-to-suite transfers to dawn access above Montmartre, every transition was quiet, punctual, and deeply attuned to the city.',
    author: 'Maya Takahashi',
    role: 'Contemporary Art Curator',
    city: 'Tokyo',
    tripFocus: 'Bespoke Gallery & Seine Week',
    initials: 'MT',
    metrics: [
      { value: '20', label: 'Arrondissements Covered' },
      { value: '15 min', label: 'Concierge Response' },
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
      'Handpicked covered passages, hidden courtyards, and Left Bank bookshops mapped for unhurried exploration.',
    column: 'left',
  },
  {
    id: 'flexible-pacing',
    index: '02',
    kicker: 'Tailored Tempo',
    title: 'Flexible Daily Pacing',
    description:
      'Thoughtfully timed schedules balancing headline landmarks with lingering moments at neighborhood cafés.',
    column: 'left',
  },
  {
    id: 'dedicated-concierge',
    index: '03',
    kicker: 'On-Ground Support',
    title: 'Dedicated Concierge',
    description:
      'Direct Parisian host support before and during your stay for Palais Garnier boxes, dining, and transfers.',
    column: 'right',
  },
  {
    id: 'priority-entry',
    index: '04',
    kicker: 'Zero Queues',
    title: 'Seamless Bookings',
    description:
      'Priority museum slots and private curator access confirmed well in advance so every day flows smoothly.',
    column: 'right',
  },
];
