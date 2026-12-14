import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  X,
  Check,
  Compass,
  ShieldCheck,
  Target,
  TrendingUp,
  Zap,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  CalendarCheck,
} from 'lucide-react';
import ScrollBackground from './components/ScrollBackground';

type NavItem = 'Home' | 'Solutions' | 'Projects' | 'About us' | 'Contact';

const NAV_ITEMS: NavItem[] = ['Home', 'Solutions', 'Projects', 'About us', 'Contact'];

export default function App() {
  const [activeNav, setActiveNav] = useState<NavItem>('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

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

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item);
    setMenuOpen(false);
    if (item === 'Contact') {
      setContactOpen(true);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!companyName.trim()) {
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
    setCompanyName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="relative min-h-screen w-full bg-black text-white selection:bg-white selection:text-black">
      <ScrollBackground />
      <div className="relative z-10">
      {/* Section 1: Hero Banner */}
      <section className="min-h-screen md:h-screen md:max-h-[900px] w-full flex flex-col px-5 py-5 sm:px-8 sm:py-6 lg:px-12 lg:py-7">
        {/* Top Navigation Bar */}
        <header className="relative z-20 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('Home');
          }}
          className="text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          SUNROCK
        </a>

        {/* Center: Navigation Pills */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex flex-nowrap w-max items-center gap-1.5 absolute left-1/2 -translate-x-1/2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`rounded-full px-3.5 lg:px-5 py-2 text-[13px] lg:text-[13.5px] leading-none whitespace-nowrap shrink-0 backdrop-blur-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive
                    ? 'bg-white text-black font-medium border border-white'
                    : 'bg-white/[0.08] border border-white/15 text-white font-normal hover:bg-white/[0.16]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        {/* Right: Open Menu */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 hover:bg-white/[0.16] text-white px-5 py-2 text-[13.5px] leading-none font-normal whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Open menu
          </button>
        </div>
      </header>

      {/* Center Hero Block */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-4">
        <div className="max-w-[300px] sm:max-w-[360px] mx-auto flex flex-col items-center">
          <h1 className="text-[32px] sm:text-[40px] md:text-[48px] font-medium leading-[1.06] tracking-[-0.03em] text-white">
            Experience
            <br />
            Paris Like
            <br />
            Never Before
          </h1>

          <p className="mt-3 text-[12.5px] sm:text-[13.5px] leading-[1.45] font-normal text-white max-w-[270px] sm:max-w-[320px]">
            From iconic landmarks to hidden cafés and unforgettable moments, we
            create journeys that feel effortless and memorable
          </p>

          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="mt-4 inline-flex items-center gap-3.5 rounded-full bg-white text-black pl-5 pr-1.5 py-1.5 hover:bg-white/95 transition-transform duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap">
              Explore tours
            </span>
            <span className="h-8 w-8 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0">
              <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
            </span>
          </button>
        </div>
      </main>

      {/* Bottom Cards Row */}
      <section
        aria-label="Key Paris Experience Highlights"
        className="relative z-10 flex flex-col md:flex-row items-stretch justify-between gap-5 mt-7 sm:mt-8"
      >
        {/* Bottom-Left Card */}
        <article className="w-full md:w-[275px] lg:w-[285px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
          <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
            <Compass className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
          </div>

          <div className="mt-4">
            <h2 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
              Authentic Paris
              <br />
              Experiences
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
              Discover hidden cafés, charming streets, and iconic landmarks with
              expert local guides who know the city best.
            </p>
          </div>
        </article>

        {/* Bottom-Right Card */}
        <article className="w-full md:w-[275px] lg:w-[285px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
          <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
            <ShieldCheck className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
          </div>

          <div className="mt-4">
            <h2 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
              Stress-Free Every Step
            </h2>
            <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
              From airport transfers to curated itineraries, we handle every
              detail so you can simply enjoy your Paris adventure.
            </p>
          </div>
        </article>
      </section>
      </section>

      {/* Section 2: Trusted Brands */}
      <section
        aria-label="Trusted Brands"
        className="w-full bg-transparent text-white pt-16 pb-16 sm:pt-24 sm:pb-20"
      >
        <div className="px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 flex flex-col items-center text-center">
          <h2 className="max-w-3xl mx-auto text-white">
            <span className="block font-editorial-italic font-normal text-[42px] sm:text-[56px] md:text-[66px] leading-[1.04] tracking-[-0.01em] text-white">
              Proudly Trusted
            </span>
            <span className="block italic font-normal text-[40px] sm:text-[54px] md:text-[62px] leading-[1.08] tracking-[-0.03em] text-white">
              by Leading Brands
              <br />
              Across Industries
              <sup className="text-[22px] sm:text-[26px] md:text-[28px] font-normal not-italic align-super ml-0.5 text-white">
                ®
              </sup>
            </span>
          </h2>

          <p className="mt-6 sm:mt-8 max-w-xs sm:max-w-sm text-[13px] sm:text-[14px] leading-[1.45] font-normal text-white">
            We&apos;ve partnered with leading
            <br />
            brands to deliver innovative and impactful
            <br />
            architectural solutions
          </p>
        </div>

        {/* Full-width Hairline Divider */}
        <div className="w-full border-t border-white/25" />

        {/* Partner Brand Logos Row */}
        <div className="px-5 sm:px-8 lg:px-12 pt-10 sm:pt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 items-center justify-items-center gap-8 sm:gap-10 text-white">
            {/* Logo 1: Architectural Building Silhouette */}
            <div className="flex flex-col items-center text-white" aria-label="Apex Construction">
              <svg viewBox="0 0 64 48" className="h-9 w-auto fill-white" aria-hidden="true">
                <path d="M10 42V18L22 10V42H10ZM26 42V6L40 12V42H26ZM44 42V16L54 22V42H44Z" />
              </svg>
              <span className="mt-1 text-[8px] font-medium tracking-[0.22em] text-white">
                CONSTRUCTION
              </span>
            </div>

            {/* Logo 2: Condon Construction */}
            <div className="flex flex-col items-center text-white" aria-label="Condon Construction">
              <svg viewBox="0 0 40 32" className="h-6 w-auto fill-white mb-1.5" aria-hidden="true">
                <path d="M20 2L34 10L28 13.5L20 9L12 13.5L6 10L20 2ZM6 14.5L12 18L20 13.5L28 18L34 14.5V19L20 27L6 19V14.5ZM20 30L34 22V25L20 32L6 25V22L20 30Z" />
              </svg>
              <span className="text-[13px] font-bold tracking-[0.14em] leading-none text-white">
                CONDON
              </span>
              <span className="mt-0.5 text-[7.5px] font-medium tracking-[0.16em] leading-none text-white">
                CONSTRUCTION
              </span>
            </div>

            {/* Logo 3: Morrison Construction */}
            <div className="flex flex-col items-start text-white" aria-label="Morrison Construction">
              <div className="flex items-center gap-1.5">
                <span className="text-[16px] font-semibold tracking-[-0.02em] leading-none text-white">
                  Morrison
                </span>
                <svg viewBox="0 0 28 16" className="h-3.5 w-auto fill-white" aria-hidden="true">
                  <path d="M2 13C8 11 16 7 25 2C20 8 13 13 4 15L2 13ZM8 14C14 12 20 9 27 6C22 10 16 14 9 15L8 14Z" />
                </svg>
              </div>
              <span className="mt-0.5 text-[15px] font-normal tracking-[-0.02em] leading-none text-white">
                Construction
              </span>
            </div>

            {/* Logo 4: Skyline Architecture */}
            <div className="flex flex-col items-center text-white" aria-label="Skyline Architecture">
              <svg viewBox="0 0 64 52" className="h-11 w-auto fill-white" aria-hidden="true">
                <path d="M26 36V10L32 5L38 10V36H26ZM17 36V17L24 13V36H17ZM40 36V15L47 19V36H40Z" />
                <path d="M8 42C18 35 46 35 56 42C44 38 20 38 8 42Z" />
                <rect x="20" y="45" width="24" height="2" rx="1" />
              </svg>
            </div>

            {/* Logo 5: Linear Tower Outline */}
            <div className="col-span-2 sm:col-span-1 flex flex-col items-center text-white" aria-label="Vance Architecture">
              <svg viewBox="0 0 72 52" className="h-11 w-auto stroke-white fill-none" strokeWidth="1.75" aria-hidden="true">
                <path d="M12 46V16L26 10V46M26 46V6L44 12V46M44 46V18L58 24V46M6 46H66" />
                <path d="M32 18V46M38 20V46M19 20V46" strokeWidth="1.25" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: About Studio & Four Staggered Cards */}
      <section
        aria-label="About Studio"
        className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >
        <div className="max-w-7xl mx-auto">
          {/* Editorial Intro Text Block (Right-Offset Placement Matching Reference) */}
          <div className="md:ml-[32%] lg:ml-[36%] max-w-3xl">
            <p className="md:ml-[18%] text-[12px] font-normal text-white/75 mb-4">
              About studio
            </p>

            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.16] tracking-[-0.025em] text-white">
              <span className="block md:pl-[18%] text-white">
                Kinetic Studio – is an SMM
              </span>
              <span className="block text-white">
                agency of bold creators{' '}
                <span className="text-white/60">that</span>
              </span>
              <span className="block text-white/60">
                delivers the power of social media
              </span>
              <span className="block text-white/60">
                with cutting-edge strategy
              </span>
            </h2>

            <p className="mt-5 md:ml-[18%] max-w-[260px] text-[12px] leading-[1.45] font-normal text-white/70">
              Crafting social-first brand narratives and performance-driven
              campaigns built to stand out.
            </p>
          </div>

          {/* Four Staggered Cards (High - Low - High - Low) */}
          <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {/* Card 1: High */}
            <article className="min-h-[290px] sm:min-h-[320px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-normal text-white/85">
                  Strategy
                </span>
                <div className="h-8 w-8 rounded-[9px] bg-white flex items-center justify-center shrink-0">
                  <Target className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-16">
                <h3 className="text-[19px] sm:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Bold strategies
                  <br />
                  that shape identities
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.45] font-normal text-white/80">
                  We craft concepts that define unique brands and strengthen
                  their presence.
                </p>
              </div>
            </article>

            {/* Card 2: Staggered Lower */}
            <article className="min-h-[290px] sm:min-h-[320px] lg:mt-20 rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-normal text-white/85">
                  Growth
                </span>
                <div className="h-8 w-8 rounded-[9px] bg-white flex items-center justify-center shrink-0">
                  <TrendingUp className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-16">
                <h3 className="text-[19px] sm:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Driving measurable
                  <br />
                  growth through impact
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.45] font-normal text-white/80">
                  Focused on reach, engagement, and real sales — not empty
                  noise.
                </p>
              </div>
            </article>

            {/* Card 3: High */}
            <article className="min-h-[290px] sm:min-h-[320px] rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-normal text-white/85">
                  Creative
                </span>
                <div className="h-8 w-8 rounded-[9px] bg-white flex items-center justify-center shrink-0">
                  <Zap className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-16">
                <h3 className="text-[19px] sm:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Creative processes
                  <br />
                  with rapid delivery
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.45] font-normal text-white/80">
                  Ideas turn into results fast, without losing quality or
                  relevance.
                </p>
              </div>
            </article>

            {/* Card 4: Staggered Lower */}
            <article className="min-h-[290px] sm:min-h-[320px] lg:mt-20 rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-normal text-white/85">
                  Powerful
                </span>
                <div className="h-8 w-8 rounded-[9px] bg-white flex items-center justify-center shrink-0">
                  <Users className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-16">
                <h3 className="text-[19px] sm:text-[20px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  A dedicated team
                  <br />
                  behind success
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.45] font-normal text-white/80">
                  Our experts guide every step, from launch to scale.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: Client Testimonial & Results */}
      <section
        aria-label="Client Testimonial and Results"
        className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Portrait Card */}
          <div className="lg:col-span-4 rounded-[20px] overflow-hidden border border-white/15 bg-white/[0.06] backdrop-blur-md min-h-[340px] lg:min-h-[430px]">
            {portraitError ? (
              <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-white/[0.04]">
                <div className="h-12 w-12 rounded-[12px] bg-white flex items-center justify-center mb-3">
                  <Users className="h-5 w-5 text-[#0A66FF]" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-white">Bernice Tay</p>
                <p className="text-xs text-white/70 mt-0.5">Bright Culture</p>
              </div>
            ) : (
              <img
                src="/src/assets/images/testimonial_portrait_bernice_1797263721558.jpg"
                alt="Bernice Tay of Bright Culture"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>

          {/* Right Testimonial Card with Blue Frosted Gradient */}
          <article className="lg:col-span-8 rounded-[20px] border border-white/15 backdrop-blur-md p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[radial-gradient(ellipse_at_bottom_center,rgba(10,102,255,0.82)_0%,rgba(10,102,255,0.34)_48%,rgba(255,255,255,0.06)_100%)]">
            <blockquote className="text-[18px] sm:text-[22px] lg:text-[25px] font-normal leading-[1.3] tracking-[-0.015em] text-white uppercase max-w-2xl">
              &laquo;I wasted my time with other agencies, but with Omni, we
              increased our revenue and got more students with low CPL and high
              ROAS&raquo;
            </blockquote>

            <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-8">
              <div>
                <p className="text-[26px] sm:text-[36px] lg:text-[42px] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                  $15-25
                </p>
                <p className="mt-2 text-[11px] sm:text-[12px] font-normal text-white/75">
                  CPL
                </p>
              </div>

              <div>
                <p className="text-[26px] sm:text-[36px] lg:text-[42px] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                  263
                </p>
                <p className="mt-2 text-[11px] sm:text-[12px] font-normal text-white/75">
                  Webinar attendees
                </p>
              </div>

              <div>
                <p className="text-[26px] sm:text-[36px] lg:text-[42px] font-normal leading-none tracking-[-0.03em] text-white tabular-nums">
                  11.11X
                </p>
                <p className="mt-2 text-[11px] sm:text-[12px] font-normal text-white/75">
                  ROAS for Crash Course
                </p>
              </div>
            </div>

            <div className="mt-10 sm:mt-12">
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.02em] text-white">
                — BERNICE TAY
              </p>
              <p className="mt-0.5 text-[11.5px] sm:text-[12px] font-normal text-white/75">
                Bright Culture
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Section 5: Four Cards (Two Left, Empty Center Space, Two Right) */}
      <section
        aria-label="Experience Features"
        className="w-full bg-transparent text-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[285px_1fr_285px] gap-6 items-stretch">
          {/* Left Column: Two Cards */}
          <div className="lg:col-start-1 flex flex-col gap-6">
            <article className="w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                <MapPin className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Curated City Routes
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
                  Handpicked neighborhoods, hidden courtyards, and iconic
                  Parisian avenues mapped for effortless exploration.
                </p>
              </div>
            </article>

            <article className="w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                <Clock className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Flexible Daily Pacing
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
                  Thoughtfully timed itineraries that balance must-see landmarks
                  with unhurried moments at local cafés.
                </p>
              </div>
            </article>
          </div>

          {/* Center column intentionally left empty for future visual */}

          {/* Right Column: Two Cards */}
          <div className="lg:col-start-3 flex flex-col gap-6">
            <article className="w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Dedicated Concierge
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
                  Personal local support before and during your stay to handle
                  dining, tickets, and private transfers.
                </p>
              </div>
            </article>

            <article className="w-full rounded-[20px] bg-white/[0.06] backdrop-blur-md border border-white/15 p-5 flex flex-col justify-between">
              <div className="h-9 w-9 rounded-[10px] bg-white flex items-center justify-center shrink-0">
                <CalendarCheck className="h-4 w-4 text-[#0A66FF] stroke-[2.25]" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <h3 className="text-[17px] sm:text-[18px] font-medium leading-[1.2] tracking-[-0.02em] text-white">
                  Seamless Bookings
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.45] font-normal text-white">
                  Priority entry and confirmed reservations arranged in advance
                  so every part of your trip flows smoothly.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Slide-Over Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-black border-l border-white/20 h-full p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold tracking-[-0.03em] text-white">
                  SUNROCK
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 rounded-full bg-white/12 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-10 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNav === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`w-full text-left rounded-full px-5 py-3 text-base transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-black font-medium'
                          : 'text-white hover:bg-white/10 font-normal'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setContactOpen(true);
              }}
              className="w-full inline-flex items-center justify-between rounded-full bg-white text-black pl-6 pr-2 py-2 cursor-pointer hover:bg-white/95 transition-colors"
            >
              <span className="text-sm font-medium">
                Explore tours
              </span>
              <span className="h-9 w-9 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0">
                <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Tour Inquiry Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={resetContactModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Explore Paris Tours"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[22px] bg-[#0B0B0B] border border-white/20 p-7 text-white"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.02em] text-white">
                  Explore Paris Tours
                </h3>
                <p className="mt-1.5 text-sm text-white/80">
                  From iconic landmarks to hidden cafés, let us plan your
                  effortless Paris journey.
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
                  Request received
                </p>
                <p className="mt-1.5 text-sm text-white/80">
                  Our Paris travel curators will send tailored tour options to{' '}
                  {email} shortly.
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
                    htmlFor="guest-name"
                    className="block text-xs font-medium text-white mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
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
                    placeholder="name@example.com"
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
                    placeholder="Preferred dates, group size, or Paris neighborhoods"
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
                  className="w-full inline-flex items-center justify-between rounded-full bg-white text-black pl-6 pr-2 py-2 font-medium hover:bg-white/95 transition-colors cursor-pointer"
                >
                  <span className="text-sm">Request tour itinerary</span>
                  <span className="h-9 w-9 rounded-full bg-[#0A66FF] text-white flex items-center justify-center shrink-0">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
