import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  X,
  Check,
  Compass,
  ShieldCheck,
  MapPin,
  Clock,
  CheckCircle2,
  CalendarCheck,
  Menu,
  Users,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import ScrollBackground from './components/ScrollBackground';
import {
  PARIS_TOURS,
  PARIS_TESTIMONIALS,
  EXPERIENCE_PILLARS,
  type ParisTour,
} from './data/parisData';

interface NavLinkItem {
  label: string;
  targetId: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Experiences', targetId: 'experiences' },
  { label: 'Partners', targetId: 'partners' },
  { label: 'Tours', targetId: 'tours' },
  { label: 'Reviews', targetId: 'testimonials' },
];

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  'curated-routes': (
    <MapPin className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
  ),
  'flexible-pacing': (
    <Clock className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
  ),
  'dedicated-concierge': (
    <CheckCircle2 className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
  ),
  'priority-entry': (
    <CalendarCheck className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
  ),
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeSection, setActiveSection] = useState<string>('experiences');
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const [selectedTourId, setSelectedTourId] = useState<string>(PARIS_TOURS[0].id);
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [partySize, setPartySize] = useState('2 Guests');
  const [preferredMonth, setPreferredMonth] = useState('May 2026');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeTestimonial = PARIS_TESTIMONIALS[activeTestimonialIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (targetId: string) => {
    setActiveSection(targetId);
    setMenuOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const openBookingForTour = (tour?: ParisTour) => {
    if (tour) {
      setSelectedTourId(tour.id);
    }
    setSubmitted(false);
    setFormError('');
    setContactOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const resetContactModal = () => {
    setContactOpen(false);
    setSubmitted(false);
    setFormError('');
    setGuestName('');
    setEmail('');
    setMessage('');
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const selectedTour =
    PARIS_TOURS.find((t) => t.id === selectedTourId) ?? PARIS_TOURS[0];

  const leftPillars = EXPERIENCE_PILLARS.filter((p) => p.column === 'left');
  const rightPillars = EXPERIENCE_PILLARS.filter((p) => p.column === 'right');

  return (
    <div className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black">
      {/* Live Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: shouldReduceMotion ? 0 : scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#0A66FF] via-white/90 to-[#0A66FF] origin-left z-50 pointer-events-none"
      />

      <ScrollBackground />

      <div className="relative z-10">
        {/* Section 1: Hero Banner */}
        <section
          id="experiences"
          className="min-h-screen md:h-screen md:max-h-[900px] w-full flex flex-col px-5 py-5 sm:px-8 sm:py-6 lg:px-12 lg:py-7"
        >
          {/* Top Navigation Bar — 3-Zone Top Bar Contract */}
          <header className="relative z-20 flex items-center justify-between gap-8">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="#experiences"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('experiences');
              }}
              className="text-[18px] sm:text-[20px] font-bold tracking-[0.06em] uppercase text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Maison Lumière
            </a>

            {/* Zone 2: Clean Single-Line Typographic Nav Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.targetId;
                return (
                  <button
                    key={item.targetId}
                    type="button"
                    onClick={() => scrollToSection(item.targetId)}
                    className={`relative py-1 text-[13.5px] leading-none whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-white after:origin-left after:transition-transform after:duration-200 ${
                      isActive
                        ? 'text-white font-medium after:scale-x-100'
                        : 'text-white/75 hover:text-white font-normal after:scale-x-0 hover:after:scale-x-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openBookingForTour()}
                className="group hidden sm:inline-flex items-center gap-3 rounded-full bg-white text-black pl-4 pr-1.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(10,102,255,0.28)] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Plan Your Trip</span>
                <span className="h-7 w-7 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                className="md:hidden h-10 w-10 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.16] text-white flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Center Hero Block — Framed Inside the Aircraft Window */}
          <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-4">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="max-w-[310px] sm:max-w-[380px] mx-auto flex flex-col items-center"
            >
              <h1 className="text-[32px] sm:text-[42px] md:text-[48px] font-medium leading-[1.06] tracking-[-0.03em] text-white [text-wrap:balance]">
                Experience Paris Like Never Before
              </h1>

              <p className="mt-3 text-[12.5px] sm:text-[13.5px] leading-[1.5] font-normal text-white/90 max-w-[280px] sm:max-w-[330px]">
                Private after-hours museum entry, twilight Seine charters, and
                hidden-quarter walks across all 20 arrondissements.
              </p>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                onClick={() => scrollToSection('tours')}
                className="group mt-5 inline-flex items-center gap-3.5 rounded-full bg-white text-black pl-5 pr-1.5 py-1.5 hover:bg-white/95 hover:shadow-[0_12px_36px_rgba(10,102,255,0.34)] transition-shadow duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap">
                  Explore curated tours
                </span>
                <span className="h-8 w-8 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.button>
            </motion.div>
          </main>

          {/* Bottom Cards Row */}
          <section
            aria-label="Key Paris Experience Highlights"
            className="relative z-10 flex flex-col md:flex-row items-stretch justify-between gap-5 mt-7 sm:mt-8"
          >
            {/* Bottom-Left Card */}
            <motion.article
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="group w-full md:w-[275px] lg:w-[290px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-white/30"
            >
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
                <Compass className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h2 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Authentic Paris
                  <br />
                  Experiences
                </h2>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white/85">
                  Discover tucked-away courtyard cafés, covered passages, and
                  private galleries with Parisian historians.
                </p>
              </div>
            </motion.article>

            {/* Bottom-Right Card */}
            <motion.article
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="group w-full md:w-[275px] lg:w-[290px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-white/30"
            >
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
                <ShieldCheck className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h2 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Stress-Free Every Step
                </h2>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white/85">
                  From Le Bourget &amp; CDG tarmac transfers to confirmed dining
                  tables, every transition runs quietly in the background.
                </p>
              </div>
            </motion.article>
          </section>
        </section>

        {/* Section 2: Parisian Hospitality & Cultural Partners */}
        <section
          id="partners"
          aria-label="Hospitality & Cultural Partners"
          className="w-full bg-transparent text-white pt-16 pb-16 sm:pt-24 sm:pb-20"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 flex flex-col items-center text-center"
          >
            <h2 className="max-w-3xl mx-auto text-white [text-wrap:balance]">
              <span className="block font-editorial-italic font-normal text-[40px] sm:text-[56px] md:text-[64px] leading-[1.04] tracking-[-0.01em] text-white">
                Proudly Trusted
              </span>
              <span className="block italic font-normal text-[38px] sm:text-[52px] md:text-[60px] leading-[1.08] tracking-[-0.03em] text-white">
                by Paris’s Finest Houses
                <sup className="text-[20px] sm:text-[24px] md:text-[26px] font-normal not-italic align-super ml-0.5 text-white">
                  ®
                </sup>
              </span>
            </h2>

            <p className="mt-6 sm:mt-8 max-w-md text-[13.5px] sm:text-[14.5px] leading-[1.5] font-normal text-white/80">
              Direct partnerships with historic palace hotels, private museum
              curators, and classic Seine river captains.
            </p>
          </motion.div>

          {/* Full-width Hairline Divider */}
          <div className="w-full border-t border-white/20" />

          {/* Partner Brand Logos Row */}
          <div className="px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12">
            <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center justify-items-center gap-8 sm:gap-10 text-white">
              {/* Partner 1: Hôtel Plaza Athénée */}
              <div
                className="group flex flex-col items-center text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Hôtel Plaza Athénée"
              >
                <svg viewBox="0 0 64 40" className="h-8 w-auto fill-current mb-1.5" aria-hidden="true">
                  <path d="M12 34V18L32 8L52 18V34H44V22L32 16L20 22V34H12ZM28 34V24H36V34H28Z" />
                </svg>
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase leading-none">
                  Plaza Athénée
                </span>
                <span className="mt-1 text-[8.5px] tracking-[0.18em] text-white/60 uppercase">
                  Avenue Montaigne
                </span>
              </div>

              {/* Partner 2: Le Meurice */}
              <div
                className="group flex flex-col items-center text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Le Meurice Paris"
              >
                <svg viewBox="0 0 48 34" className="h-7 w-auto stroke-current fill-none mb-1.5" strokeWidth="1.5" aria-hidden="true">
                  <rect x="6" y="8" width="36" height="22" rx="1" />
                  <path d="M14 30V18C14 14.5 18 12 24 12C30 12 34 14.5 34 18V30" />
                  <path d="M24 3V8" />
                </svg>
                <span className="text-[13px] font-editorial-italic tracking-[0.06em] leading-none">
                  Le Meurice
                </span>
                <span className="mt-1 text-[8.5px] tracking-[0.18em] text-white/60 uppercase">
                  Rue de Rivoli
                </span>
              </div>

              {/* Partner 3: Musée d'Orsay */}
              <div
                className="group flex flex-col items-center text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Musée d'Orsay"
              >
                <svg viewBox="0 0 56 36" className="h-8 w-auto stroke-current fill-none mb-1.5" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="28" cy="18" r="12" />
                  <path d="M28 10V18L33 21" />
                  <path d="M8 30H48" />
                </svg>
                <span className="text-[12.5px] font-medium tracking-[0.12em] uppercase leading-none">
                  Musée d’Orsay
                </span>
                <span className="mt-1 text-[8.5px] tracking-[0.16em] text-white/60 uppercase">
                  Private Access
                </span>
              </div>

              {/* Partner 4: La Réserve Paris */}
              <div
                className="group flex flex-col items-center text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                aria-label="La Réserve Paris"
              >
                <svg viewBox="0 0 56 36" className="h-8 w-auto fill-current mb-1.5" aria-hidden="true">
                  <path d="M14 30L28 6L42 30H35L28 17L21 30H14Z" />
                  <rect x="25" y="25" width="6" height="5" />
                </svg>
                <span className="text-[12px] font-semibold tracking-[0.16em] uppercase leading-none">
                  La Réserve
                </span>
                <span className="mt-1 text-[8.5px] tracking-[0.18em] text-white/60 uppercase">
                  Champs-Élysées
                </span>
              </div>

              {/* Partner 5: Bateaux Riva Paris */}
              <div
                className="col-span-2 sm:col-span-1 group flex flex-col items-center text-white/85 hover:text-white transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Bateaux Riva Paris"
              >
                <svg viewBox="0 0 72 36" className="h-8 w-auto stroke-current fill-none mb-1.5" strokeWidth="1.6" aria-hidden="true">
                  <path d="M8 22H58L65 16H18L8 22Z" />
                  <path d="M6 27C16 25 28 29 38 27C48 25 58 29 66 27" />
                  <path d="M26 16L32 10H46L50 16" />
                </svg>
                <span className="text-[12px] font-semibold tracking-[0.14em] uppercase leading-none">
                  Riva Seine
                </span>
                <span className="mt-1 text-[8.5px] tracking-[0.16em] text-white/60 uppercase">
                  Pont Alexandre III
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Signature Paris Tours & Four Staggered Photo Cards */}
        <section
          id="tours"
          aria-label="Signature Paris Tours"
          className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
        >
          <div className="max-w-7xl mx-auto">
            {/* Editorial Intro Text Block */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="md:ml-[28%] lg:ml-[34%] max-w-3xl"
            >
              <p className="md:ml-[18%] text-[12.5px] font-normal text-white/75 mb-4">
                About Maison Lumière
              </p>

              <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.16] tracking-[-0.025em] text-white [text-wrap:balance]">
                <span className="block md:pl-[18%] text-white">
                  Maison Lumière — is a private
                </span>
                <span className="block text-white">
                  Paris travel house{' '}
                  <span className="text-white/65">opening</span>
                </span>
                <span className="block text-white/65">
                  after-hours galleries, river charters,
                </span>
                <span className="block text-white/65">
                  and hidden quarter tables
                </span>
              </h2>

              <p className="mt-5 md:ml-[18%] max-w-[300px] text-[13px] leading-[1.5] font-normal text-white/75">
                Every itinerary is led by resident art historians, sommeliers, and
                chauffeurs who live in the quarters you explore.
              </p>
            </motion.div>

            {/* Four Staggered Photographic Tour Cards (High - Low - High - Low) */}
            <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
              {PARIS_TOURS.map((tour, idx) => {
                const isImgBroken = failedImages[tour.id];
                return (
                  <motion.article
                    key={tour.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`group rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 overflow-hidden flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-white/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)] ${
                      tour.staggered ? 'lg:mt-16' : ''
                    }`}
                  >
                    {/* Card Media Frame (4:3) */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/[0.04]">
                      {isImgBroken ? (
                        <div className="h-full w-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#0A66FF]/25 via-black to-white/5">
                          <Compass className="h-6 w-6 text-white/80 mb-2" aria-hidden="true" />
                          <span className="text-xs font-medium text-white/90">
                            {tour.district}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={tour.image}
                          alt={tour.alt}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(tour.id)}
                          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                      />
                      <span className="absolute bottom-3 left-4 text-[11.5px] font-medium text-white/90 tracking-[0.01em]">
                        {tour.index}. {tour.category}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[18px] sm:text-[19px] font-medium leading-[1.22] tracking-[-0.02em] text-white">
                          {tour.title}
                        </h3>

                        {/* Zero-pill metadata */}
                        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/70 tabular-nums">
                          <span>{tour.district}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tour.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-white/95 font-medium">{tour.price}</span>
                        </div>

                        <p className="mt-3 text-[12.5px] leading-[1.5] font-normal text-white/80">
                          {tour.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => openBookingForTour(tour)}
                        className="mt-5 pt-3.5 border-t border-white/15 w-full flex items-center justify-between text-[12.5px] font-medium text-white/90 group-hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <span>Reserve experience</span>
                        <span className="h-7 w-7 rounded-full bg-white/10 group-hover:bg-[#0A66FF] text-white flex items-center justify-center transition-all duration-200">
                          <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Traveler Testimonial & Verified Paris Track Record */}
        <section
          id="testimonials"
          aria-label="Traveler Testimonials and Track Record"
          className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* Left Portrait Card */}
            <div className="group lg:col-span-4 rounded-[20px] overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-md min-h-[340px] lg:min-h-[440px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="h-full w-full"
                >
                  {activeTestimonial.portrait && !failedImages[activeTestimonial.id] ? (
                    <img
                      src={activeTestimonial.portrait}
                      alt={`${activeTestimonial.author}, ${activeTestimonial.role} in ${activeTestimonial.city}`}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(activeTestimonial.id)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-[radial-gradient(circle_at_top,rgba(10,102,255,0.35),rgba(255,255,255,0.03)_70%)]">
                      <div className="h-16 w-16 rounded-full border border-white/25 bg-white/10 flex items-center justify-center mb-4 text-lg font-medium tracking-wider text-white">
                        {activeTestimonial.initials}
                      </div>
                      <p className="text-base font-medium text-white">
                        {activeTestimonial.author}
                      </p>
                      <p className="text-xs text-white/75 mt-1">
                        {activeTestimonial.role} · {activeTestimonial.city}
                      </p>
                      <p className="mt-4 text-xs text-white/60">
                        {activeTestimonial.tripFocus}
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Testimonial Card with Blue Frosted Gradient */}
            <article className="lg:col-span-8 rounded-[20px] border border-white/15 backdrop-blur-md p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[radial-gradient(ellipse_at_bottom_center,rgba(10,102,255,0.82)_0%,rgba(10,102,255,0.34)_48%,rgba(255,255,255,0.06)_100%)]">
              {/* Interactive Guest Story Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
                <div className="flex items-center gap-2 text-xs text-white/75">
                  <Users className="h-3.5 w-3.5 text-white/80" aria-hidden="true" />
                  <span>Verified Guest Stories</span>
                </div>

                <div
                  role="tablist"
                  aria-label="Select guest story"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-black/30 border border-white/15"
                >
                  {PARIS_TESTIMONIALS.map((item, idx) => {
                    const isSelected = idx === activeTestimonialIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTestimonialIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isSelected
                            ? 'bg-white text-black shadow-sm'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {item.author}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="flex-1 flex flex-col justify-between pt-8"
                >
                  <blockquote className="text-[19px] sm:text-[23px] lg:text-[26px] font-normal leading-[1.35] tracking-[-0.015em] text-white max-w-2xl">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </blockquote>

                  <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-8">
                    {activeTestimonial.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[26px] sm:text-[36px] lg:text-[42px] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                          {metric.value}
                        </p>
                        <p className="mt-2 text-[11px] sm:text-[12px] font-normal text-white/80">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 sm:mt-12 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-medium tracking-[0.01em] text-white">
                        {activeTestimonial.author}
                      </p>
                      <p className="mt-0.5 text-[12px] font-normal text-white/75">
                        {activeTestimonial.role} · {activeTestimonial.city} ·{' '}
                        {activeTestimonial.tripFocus}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </article>
          </motion.div>
        </section>

        {/* Section 5: Four Concierge Pillars Flanking the Center Eiffel Tower */}
        <section
          aria-label="Concierge Pillars"
          className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[295px_1fr_295px] gap-6 items-stretch">
            {/* Left Column: Two Cards */}
            <div className="lg:col-start-1 flex flex-col gap-6">
              {leftPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-white/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
                      {PILLAR_ICONS[pillar.id]}
                    </div>
                    <span className="text-[11.5px] font-normal text-white/65 tabular-nums">
                      {pillar.index} · {pillar.kicker}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white/85">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Center column intentionally preserved so the Eiffel Tower scroll frame emerges unobstructed */}

            {/* Right Column: Two Cards */}
            <div className="lg:col-start-3 flex flex-col gap-6">
              {rightPillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:bg-white/[0.09] hover:border-white/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
                      {PILLAR_ICONS[pillar.id]}
                    </div>
                    <span className="text-[11.5px] font-normal text-white/65 tabular-nums">
                      {pillar.index} · {pillar.kicker}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white/85">
                      {pillar.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Parisian Footer */}
        <footer className="w-full border-t border-white/15 bg-black/55 backdrop-blur-md px-5 py-10 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-sm font-bold tracking-[0.06em] uppercase text-white">
                Maison Lumière
              </p>
              <p className="mt-1.5 text-xs text-white/65">
                14 Rue du Faubourg Saint-Honoré, 75008 Paris · Daily 08:00 – 22:00 CET
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-white/75">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => scrollToSection(item.targetId)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => openBookingForTour()}
                className="text-white font-medium hover:text-[#66A3FF] transition-colors cursor-pointer"
              >
                Request Private Itinerary
              </button>
            </div>
          </div>
        </footer>

        {/* Slide-Over Mobile Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
              onClick={() => setMenuOpen(false)}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Navigation Menu"
                initial={shouldReduceMotion ? false : { x: '100%' }}
                animate={{ x: 0 }}
                exit={shouldReduceMotion ? undefined : { x: '100%' }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-sm bg-black border-l border-white/20 h-full p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold tracking-[0.06em] uppercase text-white">
                      Maison Lumière
                    </span>
                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      aria-label="Close menu"
                      className="h-10 w-10 rounded-full bg-white/12 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-10 flex flex-col gap-2">
                    {NAV_LINKS.map((item) => {
                      const isActive = activeSection === item.targetId;
                      return (
                        <button
                          key={item.targetId}
                          type="button"
                          onClick={() => scrollToSection(item.targetId)}
                          className={`w-full text-left rounded-lg px-4 py-3 text-base transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-white text-black font-medium'
                              : 'text-white hover:bg-white/10 font-normal'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openBookingForTour();
                  }}
                  className="w-full inline-flex items-center justify-between rounded-full bg-white text-black pl-6 pr-2 py-2 cursor-pointer hover:bg-white/95 transition-colors"
                >
                  <span className="text-sm font-medium">Plan Your Trip</span>
                  <span className="h-9 w-9 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tour Inquiry & Concierge Modal */}
        <AnimatePresence>
          {contactOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={resetContactModal}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Reserve a Paris Tour"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md rounded-[22px] bg-[#0B0B0B] border border-white/20 p-7 text-white max-h-[90vh] overflow-y-auto"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-white">
                      Plan Your Paris Stay
                    </h3>
                    <p className="mt-1.5 text-sm text-white/75">
                      Our Faubourg Saint-Honoré curators confirm availability and
                      private access within 2 hours.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetContactModal}
                    aria-label="Close modal"
                    className="h-9 w-9 rounded-full bg-white/12 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {submitted ? (
                  <div className="mt-7 rounded-2xl border border-white/20 bg-white/[0.05] p-6 text-center">
                    <div className="mx-auto h-10 w-10 rounded-full bg-[#0A66FF] text-white flex items-center justify-center">
                      <Check className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-base font-medium text-white">
                      Itinerary request confirmed
                    </p>
                    <p className="mt-2 text-sm text-white/80">
                      We have reserved priority holding for{' '}
                      <span className="text-white font-medium">
                        {selectedTour.title}
                      </span>{' '}
                      ({partySize}, {preferredMonth}). Detailed options are on
                      their way to {email}.
                    </p>
                    <button
                      type="button"
                      onClick={resetContactModal}
                      className="mt-6 rounded-full bg-white text-black px-6 py-2.5 text-sm font-medium hover:bg-white/95 transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="tour-select"
                        className="block text-xs font-medium text-white mb-1.5"
                      >
                        Selected experience
                      </label>
                      <select
                        id="tour-select"
                        value={selectedTourId}
                        onChange={(e) => setSelectedTourId(e.target.value)}
                        className="w-full rounded-xl bg-black border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                      >
                        {PARIS_TOURS.map((tour) => (
                          <option key={tour.id} value={tour.id}>
                            {tour.title} ({tour.price})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="party-size"
                          className="block text-xs font-medium text-white mb-1.5"
                        >
                          Party size
                        </label>
                        <select
                          id="party-size"
                          value={partySize}
                          onChange={(e) => setPartySize(e.target.value)}
                          className="w-full rounded-xl bg-black border border-white/20 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                        >
                          <option value="2 Guests">2 Guests</option>
                          <option value="4 Guests">4 Guests</option>
                          <option value="6 Guests">6 Guests</option>
                          <option value="Private Group (8+)">Private Group (8+)</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="preferred-month"
                          className="block text-xs font-medium text-white mb-1.5"
                        >
                          Preferred window
                        </label>
                        <select
                          id="preferred-month"
                          value={preferredMonth}
                          onChange={(e) => setPreferredMonth(e.target.value)}
                          className="w-full rounded-xl bg-black border border-white/20 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-white"
                        >
                          <option value="April 2026">April 2026</option>
                          <option value="May 2026">May 2026</option>
                          <option value="June 2026">June 2026</option>
                          <option value="September 2026">September 2026</option>
                          <option value="October 2026">October 2026</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-xs font-medium text-white mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="e.g. Camille Laurent"
                        className="w-full rounded-xl bg-black border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block text-xs font-medium text-white mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="camille@atelier.fr"
                        className="w-full rounded-xl bg-black border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="trip-notes"
                        className="block text-xs font-medium text-white mb-1.5"
                      >
                        Travel preferences (optional)
                      </label>
                      <textarea
                        id="trip-notes"
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Hotel name, dietary preferences, or private transfers"
                        className="w-full rounded-xl bg-black border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs text-white border border-white/30 rounded-lg px-3 py-2 bg-white/10">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="group w-full inline-flex items-center justify-between rounded-full bg-white text-black pl-6 pr-2 py-2 font-medium hover:bg-white/95 transition-all duration-200 cursor-pointer"
                    >
                      <span className="text-sm">Request bespoke itinerary</span>
                      <span className="h-9 w-9 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0">
                        <ArrowUpRight className="h-4 w-4 stroke-[2.25] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </button>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
