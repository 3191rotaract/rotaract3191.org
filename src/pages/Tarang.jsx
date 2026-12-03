import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  CalendarDays,
  Check,
  Clapperboard,
  Copy,
  Download,
  FlaskConical,
  Heart,
  Home as HomeIcon,
  Megaphone,
  MessageCircle,
  Music,
  Palette,
  Paperclip,
  PartyPopper,
  Phone,
  Smartphone,
  Sparkles,
  Theater,
  Trophy,
  Users,
  Utensils,
} from 'lucide-react'

const NAV_LINKS = [
  { label: 'What is Tarang', href: '#about' },
  { label: 'Events', href: '#lineup' },
  { label: 'Get Involved', href: '#clubs' },
  { label: 'Sponsor ₹599', href: '#sponsor' },
  { label: 'Team', href: '#team' },
]

const HIGHLIGHTS = [
  {
    icon: Theater,
    title: 'Cultural Competitions & Performances',
    desc: 'Showcase talents on a welcoming stage built to turn shy smiles into roaring applause.',
  },
  {
    icon: PartyPopper,
    title: 'Annual Day Excitement',
    desc: 'Experience the joy, energy, and togetherness of a vibrant annual day celebration.',
  },
  {
    icon: Palette,
    title: 'Space to Unleash Creativity',
    desc: 'Interactive activities designed to spark imagination, curiosity, and confidence.',
  },
  {
    icon: BookOpen,
    title: 'Books & Learning Essentials',
    desc: 'Take home thoughtful books, stationery, and creative essentials to keep dreams soaring.',
  },
]

const EVENT_LINEUP = [
  {
    category: 'Music',
    icon: Music,
    accent: 'bg-sky-500/15 text-sky-700 border-sky-200',
    events: ['Solo Singing', 'Group Singing'],
  },
  {
    category: 'Dance',
    icon: Sparkles,
    accent: 'bg-[#d41367]/10 text-[#d41367] border-[#d41367]/20',
    events: ['Solo Dance', 'Group Dance'],
  },
  {
    category: 'Performances',
    icon: Clapperboard,
    accent: 'bg-amber-500/15 text-amber-800 border-amber-200',
    events: ['Mono Acting', 'Drama', 'Fancy Dress'],
  },
  {
    category: 'Creativity',
    icon: Palette,
    accent: 'bg-rose-500/10 text-rose-700 border-rose-200',
    events: ['Drawing', 'Origami'],
  },
  {
    category: 'Knowledge & Innovation',
    icon: FlaskConical,
    accent: 'bg-indigo-500/10 text-indigo-700 border-indigo-200',
    events: ['Science Exhibition', 'Quiz', 'Spelling Bee'],
  },
]

const REGISTRATION_STEPS = [
  {
    step: '01',
    title: 'Reach Out Locally',
    desc: 'Identify and connect with Children’s Homes and NGOs in your club’s locality.',
  },
  {
    step: '02',
    title: 'Invite Them to Tarang',
    desc: 'Share the vision and invite their children to join the celebration.',
  },
  {
    step: '03',
    title: 'Complete Registration',
    desc: 'Submit their details through the official organization registration portal.',
  },
]

const PARTNER_ROLES = [
  {
    badge: 'HOST CLUB',
    icon: Trophy,
    highlight: 'Bring sponsorship worth ₹55,000+',
    points: ['Lead the impact by bringing sponsorship worth ₹55,000+ to power the celebration.'],
    tilt: 'md:-rotate-1',
    tagColor: 'text-[#194696]',
    planeColor: 'text-rose-500',
  },
  {
    badge: 'PARTNER CLUB',
    icon: Users,
    highlight: 'Outreach, PR & Competitions',
    points: [
      'Register maximum NGOs & Children’s Homes',
      'Partner in PR, Venue, SAA & more',
      'Take up the responsibility of one Competition',
    ],
    tilt: 'md:rotate-1',
    tagColor: 'text-[#d41367]',
    planeColor: 'text-sky-500',
  },
  {
    badge: 'TARANG AMBASSADORS',
    icon: Megaphone,
    highlight: 'Have 5K+ followers?',
    points: ['Join us to promote TARANG 2026 and inspire community-wide participation!'],
    tilt: 'md:-rotate-1',
    tagColor: 'text-amber-700',
    planeColor: 'text-violet-500',
  },
]

const SPONSORSHIP_ITEMS = [
  {
    icon: BookOpen,
    title: 'Stationery Kit',
    desc: 'Bag, notebooks, pencil, pen, colouring pens, exam pad, comic book & brain teasers.',
  },
  {
    icon: Utensils,
    title: 'Food',
    desc: 'Wholesome meals and refreshments throughout the celebration.',
  },
  {
    icon: Bus,
    title: 'Transportation',
    desc: 'Safe round-trip travel between each Children’s Home / NGO and the venue.',
  },
  {
    icon: Award,
    title: 'Medals, Certificates & Trophies',
    desc: 'Recognition and awards to celebrate every participant and winner.',
  },
]

const KID_COST = 599
const UPI_ID = 'MAB.037348016150057@AXISBANK'
const UPI_PAYEE_NAME = 'ROTARACT DISTRICT ORGAN'
const UPI_MCC = '8398'

function buildUpiUrl(amount) {
  const base = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_PAYEE_NAME)}&mc=${UPI_MCC}&cu=INR&tn=${encodeURIComponent('Tarang 2026 Sponsorship')}`
  return amount > 0 ? `${base}&am=${amount}` : base
}

const CHILD_TIERS = [
  { count: 1, label: '1 Kid', amount: '₹599' },
  { count: 2, label: '2 Kids', amount: '₹1,198' },
  { count: 5, label: '5 Kids', amount: '₹2,995' },
  { count: 10, label: '10 Kids', amount: '₹5,990' },
]

const BANK_DETAILS = [
  { label: 'Account Name', value: 'Rotaract District Organisation 3191' },
  { label: 'Account Number', value: '923 0200 3685 2958', copyValue: '923020036852958' },
  { label: 'IFSC Code', value: 'UTIB0001615', copyValue: 'UTIB0001615' },
  { label: 'Bank & Branch', value: 'Axis Bank · BTM Layout Bangalore (KT)' },
  { label: 'Account Type', value: 'Current Account' },
]

const TEAM_TARANG = [
  {
    name: 'Rtn. Rtr. Anirudh G Kulkarni',
    role: 'District Rotaract Representative',
  },
  {
    name: 'IPP Rtr. Gouthami Parthasarathy',
    role: 'Event Chair',
    phone: '+91 9739219881',
    phoneRaw: '+919739219881',
    waRaw: '919739219881',
  },
  {
    name: 'Rtr. Utsav Kumar Sahoo',
    role: 'Event Co-Chair',
    phone: '+91 9113278597',
    phoneRaw: '+919113278597',
    waRaw: '919113278597',
  },
  {
    name: 'Rtr. Adithya N',
    role: 'Event Secretary',
    phone: '+91 9538360971',
    phoneRaw: '+919538360971',
    waRaw: '919538360971',
  },
]

function CarnivalAwning() {
  const stripes = Array.from({ length: 28 })
  return (
    <div aria-hidden="true" className="w-full overflow-hidden">
      <div className="flex w-full">
        {stripes.map((_, idx) => {
          const isNavy = idx % 2 === 0
          return (
            <div
              key={idx}
              className={`relative h-5 flex-1 min-w-[24px] rounded-b-full border-b-2 border-[#f5b027] sm:h-6 ${isNavy ? 'bg-[#153264]' : 'bg-[#fbf6ea]'
                }`}
            >
              <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#f5b027]" />
            </div>
          )
        })}
      </div>
    </div>
  )
}

function FerrisWheelWatermark() {
  const spokes = Array.from({ length: 12 })
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 220"
      className="h-full w-full text-[#153264]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="100" cy="95" r="72" />
      <circle cx="100" cy="95" r="56" strokeDasharray="5 5" />
      <circle cx="100" cy="95" r="10" />
      {spokes.map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180
        const x2 = 100 + 72 * Math.cos(angle)
        const y2 = 95 + 72 * Math.sin(angle)
        return (
          <g key={i}>
            <line x1="100" y1="95" x2={x2} y2={y2} />
            <rect x={x2 - 6} y={y2 - 4} width="12" height="10" rx="3" fill="#fbf6ea" />
          </g>
        )
      })}
      <line x1="100" y1="95" x2="62" y2="205" strokeWidth="3.5" />
      <line x1="100" y1="95" x2="138" y2="205" strokeWidth="3.5" />
      <line x1="48" y1="205" x2="152" y2="205" strokeWidth="4" />
    </svg>
  )
}

function PaperPlaneSvg({ className = 'w-8 h-8 text-sky-500' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 28" fill="none" className={className}>
      <path d="M2 15L34 2L22 26L15 17L2 15Z" fill="currentColor" opacity="0.9" />
      <path d="M34 2L15 17L17 24" stroke="#153264" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

export default function Tarang() {
  const [copiedKey, setCopiedKey] = useState('')
  const [selectedTier, setSelectedTier] = useState(1)
  const [customAmount, setCustomAmount] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const parsedCustom = Number(customAmount)
  const effectiveAmount =
    selectedTier === 'custom'
      ? Number.isFinite(parsedCustom) && parsedCustom > 0
        ? Math.round(parsedCustom * 100) / 100
        : 0
      : selectedTier * KID_COST

  const upiUrl = buildUpiUrl(effectiveAmount)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    let active = true
    QRCode.toDataURL(upiUrl, {
      width: 440,
      margin: 2,
      color: { dark: '#153264', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => {
        if (active) setQrDataUrl('')
      })
    return () => {
      active = false
    }
  }, [upiUrl])

  function handleCopy(label, value) {
    if (!navigator?.clipboard) return
    navigator.clipboard.writeText(value).then(() => {
      setCopiedKey(label)
      setTimeout(() => setCopiedKey((current) => (current === label ? '' : current)), 2000)
    })
  }

  return (
    <div
      id="top"
      className="min-h-screen w-full text-[#153264] selection:bg-[#f5b027]/40 selection:text-[#153264]"
      style={{
        fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
        background:
          'linear-gradient(180deg, #f8e5dc 0%, #eef5fc 26%, #d9ecff 55%, #f5efe6 82%, #e6f2ff 100%)',
      }}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Rye&display=swap"
        rel="stylesheet"
      />
      <title>TARANG 2026 — Empowering Dreams, One Wave at a Time | Rotaract District 3191</title>

      {/* CARNIVAL AWNING TOP BAR */}
      <CarnivalAwning />

      {/* STICKY THEMED NAV */}
      <header className="sticky top-0 z-40 border-b border-[#153264]/15 bg-[#fbf6ea]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <a
                href="#top"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 sm:gap-3"
              >
                <img
                  src="/assets/Events/tarang/tarang-logo.png"
                  alt="Tarang 2026"
                  className="h-9 w-auto shrink-0 sm:h-12"
                />
                <span className="h-5 w-px shrink-0 bg-[#153264]/20 sm:h-6" aria-hidden="true" />
                <img
                  src="/assets/brand-centre/2026-27/Rotaract 3191 CLA - Cranberry.png"
                  alt="Rotaract District 3191"
                  className="h-8 w-auto shrink-0 sm:h-9"
                />
              </a>
            </div>

            <nav aria-label="Tarang navigation" className="flex shrink-0 items-center gap-2">
              <div className="hidden items-center gap-1.5 md:flex">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#153264]/80 transition hover:bg-[#153264] hover:text-[#fbf6ea]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <Link
                to="/"
                className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#153264] bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#153264] shadow-xs transition hover:bg-[#153264] hover:text-white"
              >
                <ArrowLeft size={13} />
                Back to Main Page
              </Link>

              <button
                type="button"
                aria-label="Toggle Tarang navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#153264]/25 bg-white text-[#153264] shadow-xs transition hover:border-[#153264] md:hidden"
              >
                <span className="relative flex h-4 w-5 flex-col justify-between">
                  <span
                    className={`h-0.5 w-full rounded-full bg-current transition ${
                      mobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`h-0.5 w-full rounded-full bg-current transition ${
                      mobileMenuOpen ? 'opacity-0' : ''
                    }`}
                  />
                  <span
                    className={`h-0.5 w-full rounded-full bg-current transition ${
                      mobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </nav>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Tarang navigation"
              className="mt-3 flex flex-col gap-1.5 rounded-2xl border-2 border-[#153264]/15 bg-white p-2.5 shadow-lg md:hidden"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-center text-xs font-extrabold uppercase tracking-wider text-[#153264] transition hover:bg-[#fbf6ea]"
                >
                  {item.label}
                </a>
              ))}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#153264] bg-[#153264] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#194696]"
              >
                <ArrowLeft size={13} />
                Back to Main Page
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* FULL-BLEED SKY & CLOUDS BODY WITH POSTER DOUBLE-LINE SIDE FRAME */}
      <div className="relative overflow-hidden">
        {/* Soft pastel cloud glows matching Poster 1 & 2 */}
        <div className="pointer-events-none absolute -top-16 left-1/4 h-96 w-96 rounded-full bg-white/70 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-[#f5b027]/20 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 -left-24 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 right-10 h-96 w-96 rounded-full bg-rose-200/30 blur-3xl" />

        {/* Subtle vertical poster rules on wide screens */}
        <div className="pointer-events-none fixed inset-y-0 left-3 hidden w-1 border-x border-[#153264]/15 2xl:block" />
        <div className="pointer-events-none fixed inset-y-0 right-3 hidden w-1 border-x border-[#153264]/15 2xl:block" />

        <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-12 sm:space-y-16">
          {/* 1. HERO POSTER SECTION */}
          <section className="relative overflow-hidden rounded-[2rem] border-2 border-[#153264]/20 bg-[linear-gradient(155deg,#fff9ef_0%,#f7e2d9_42%,#dceeff_100%)] p-6 shadow-[0_24px_64px_rgba(21,50,100,0.12)] sm:p-10 lg:p-12">
            {/* Double decorative inner border like Poster 1 */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[1.5rem] border border-[#153264]/20 sm:inset-3.5" />

            {/* Subtle Ferris Wheel watermark */}
            <div className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 opacity-[0.09] sm:h-72 sm:w-72">
              <FerrisWheelWatermark />
            </div>

            {/* Decorative floating stars & airplane */}
            <div className="pointer-events-none absolute right-8 top-8 hidden items-center gap-2 opacity-60 sm:flex">
              <span className="h-px w-24 border-t-2 border-dashed border-[#153264]/40" />
              <PaperPlaneSvg className="h-7 w-7 text-[#153264]" />
            </div>

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              {/* Logo showcase: top on mobile, right on desktop */}
              <div className="flex flex-col items-center justify-center lg:order-2 lg:col-span-5">
                <div className="relative flex w-full max-w-xs flex-col items-center rounded-3xl border-2 border-[#f5b027] bg-white/80 p-6 shadow-lg backdrop-blur-xs sm:max-w-sm sm:p-8">
                  <img
                    src="/assets/Events/tarang/tarang-logo.png"
                    alt="Tarang — Empowering Dreams, One Wave at a Time"
                    className="h-auto max-h-60 w-full object-contain drop-shadow-sm"
                  />
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#153264]/75">
                    <span>Rotaract 3191</span>
                    <span className="text-[#d41367]">•</span>
                    <span>Create Lasting Impact</span>
                  </div>
                </div>
              </div>

              {/* Hero Copy & CTAs */}
              <div className="space-y-5 text-center lg:order-1 lg:col-span-7 lg:text-left">
                {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#153264]/20 bg-white/80 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#153264] shadow-2xs">
                  <Sparkles size={13} className="text-[#f5b027]" />
                  Annual District Initiative · R.Y. 2026–27
                </div> */}

                <div>
                  <h1
                    className="text-4xl tracking-wider text-[#153264] drop-shadow-[2px_3px_0px_#f5b027] sm:text-6xl lg:text-[4.25rem]"
                    style={{ fontFamily: "'Rye', serif" }}
                  >
                    TARANG 2026
                  </h1>
                  <p
                    className="mt-2 text-2xl font-bold text-[#194696] sm:text-3xl"
                    style={{ fontFamily: "'Caveat', cursive" }}
                  >
                    Where little dreams find Big stages!
                  </p>
                  <p className="mt-1 text-sm font-bold uppercase tracking-[0.2em] text-[#d41367] sm:text-base">
                    Empowering Dreams, One Wave at a Time
                  </p>
                </div>

                {/* Golden Brush-Stroke Date + Key Tags (stated once!) */}
                <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <span
                    className="inline-flex items-center gap-2 rounded-xl bg-[#f5b027] px-5 py-2 text-sm font-black text-[#153264] shadow-[0_4px_0_#153264] sm:text-base"
                    style={{ transform: 'rotate(-1deg)' }}
                  >
                    <CalendarDays size={17} />
                    20th December 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#153264]/20 bg-white/85 px-4 py-2 text-xs font-extrabold text-[#153264] sm:text-sm">
                    <Sparkles size={14} className="text-[#d41367]" />
                    5+ Years of Impact
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#153264]/20 bg-white/85 px-4 py-2 text-xs font-extrabold text-[#153264] sm:text-sm">
                    <HomeIcon size={14} className="text-[#194696]" />
                    NGOs &amp; Children’s Homes
                  </span>
                </div>

                {/* Primary CTAs */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center lg:justify-start">
                  <Link
                    to="/Tarang-Organization-Registrations"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#153264] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_5px_0_#f5b027] transition hover:-translate-y-0.5 hover:bg-[#194696]"
                  >
                    Register NGO / Home
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href="#sponsor"
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border-2 border-[#153264] bg-[#fbf6ea] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#153264] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#f5b027]"
                  >
                    <Heart size={16} className="text-[#d41367]" />
                    Sponsor a Child · ₹599
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. WHAT IS TARANG? (POSTER 1 INSPIRED) */}
          <section id="about" className="scroll-mt-24 space-y-8">
            <div className="mx-auto max-w-3xl text-center space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#194696]">
                About the Initiative
              </p>
              <h2
                className="text-3xl text-[#153264] drop-shadow-[1px_2px_0px_#f5b027] sm:text-5xl"
                style={{ fontFamily: "'Rye', serif" }}
              >
                WHAT IS TARANG?
              </h2>
              <p className="text-base leading-relaxed text-[#153264]/85 sm:text-lg font-medium">
                TARANG is an annual celebration by Rotaract District 3191 bringing children from NGOs, orphanages, and Children’s Homes together for a day of creativity, confidence, and unforgettable memories.
              </p>
            </div>

            {/* 4 Gold-Corner Carnival Cards matching Poster 1 */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="group relative flex flex-col items-center rounded-2xl border-2 border-[#f0b45c] bg-[#fffaf0]/90 p-6 text-center shadow-[0_10px_30px_rgba(21,50,100,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Corner ornaments like Poster 1 */}
                    <span className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l-2 border-t-2 border-[#153264]/40" />
                    <span className="pointer-events-none absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r-2 border-t-2 border-[#153264]/40" />
                    <span className="pointer-events-none absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b-2 border-l-2 border-[#153264]/40" />
                    <span className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b-2 border-r-2 border-[#153264]/40" />

                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#153264]/15 bg-white text-[#153264] shadow-2xs transition group-hover:scale-105 group-hover:border-[#f5b027]">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-base font-extrabold text-[#153264] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#153264]/80">{item.desc}</p>
                  </div>
                )
              })}
            </div>

            {/* Poster 1 Quote + Navy Bottom Ribbon */}
            <div className="overflow-hidden rounded-3xl border-2 border-[#153264] bg-[#fbf6ea] shadow-md">
              <div className="flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
                <div className="h-24 w-24 shrink-0 opacity-85 sm:h-28 sm:w-28">
                  <FerrisWheelWatermark />
                </div>
                <p className="text-base font-semibold leading-relaxed text-[#153264] sm:text-lg">
                  “Every child is a star in the making. All they need is a stage to showcase their talent, an audience to cheer them on, and an opportunity to let their dreams soar.{' '}
                  <span className="font-black text-[#194696]">
                    Let’s go from shy smiles to roaring applause!
                  </span>
                  ”
                </p>
              </div>
              <div className="bg-[#153264] px-4 py-3 text-center">
                <p
                  className="text-xs tracking-[0.22em] text-[#fbf6ea] sm:text-sm"
                  style={{ fontFamily: "'Rye', serif" }}
                >
                  TARANG : LET THEIR TALENTS TAKE FLIGHT
                </p>
              </div>
            </div>
          </section>

          {/* 2B. 12 EVENTS LINEUP */}
          <section
            id="lineup"
            className="scroll-mt-24 relative overflow-hidden rounded-[2rem] border-2 border-[#153264]/20 bg-[linear-gradient(155deg,#fffaf0_0%,#fef2e8_45%,#e4f1fe_100%)] p-6 shadow-lg sm:p-10 space-y-8"
          >
            <div className="mx-auto max-w-3xl text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#153264]/15 bg-white/85 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#194696]">
                The TARANG 2026 Event Lineup
              </div>
              <h2
                className="text-3xl text-[#153264] drop-shadow-[1px_2px_0px_#f5b027] sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Rye', serif" }}
              >
                12 EVENTS. ONE BIG STAGE.
              </h2>
              <p
                className="text-2xl font-bold text-[#d41367] sm:text-3xl"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Countless Talents!
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#153264]/85 sm:text-base">
                From music and dance to creativity, science, and everything in between — there’s something for every child to explore, experience, and shine!
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left: Provided 12-Events Photo Collage */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-3xl border-[3px] border-[#153264] bg-white p-1.5 shadow-[0_16px_38px_rgba(21,50,100,0.12)]">
                  <div className="overflow-hidden rounded-[1.35rem] border-2 border-[#f5b027]">
                    <img
                      src="/assets/Events/tarang/events-collage.webp"
                      alt="Tarang 12 Events collage — Solo Dance, Origami, Science Exhibition, Group Dance, Mono Acting, Group Singing, Quiz, Spelling Bee, Fancy Dress, Solo Singing, Drawing, and Drama"
                      className="h-auto w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Right: 5 Structured Event Categories */}
              <div className="space-y-4 lg:col-span-6">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {EVENT_LINEUP.map((group, idx) => {
                    const Icon = group.icon
                    const isLast = idx === EVENT_LINEUP.length - 1
                    return (
                      <div
                        key={group.category}
                        className={`rounded-3xl border-2 border-[#f0b45c]/70 bg-white/95 p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${isLast ? 'sm:col-span-2' : ''
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${group.accent}`}
                          >
                            <Icon size={18} />
                          </span>
                          <h3 className="text-base font-black text-[#153264]">
                            {group.category}
                          </h3>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {group.events.map((eventName) => (
                            <span
                              key={eventName}
                              className="rounded-xl border border-[#153264]/15 bg-[#fbf6ea] px-3 py-1 text-xs font-extrabold text-[#153264] sm:text-sm"
                            >
                              {eventName}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="pt-1 text-center lg:text-left">
                  <p className="inline-block rounded-2xl border border-[#153264]/15 bg-[#153264] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#fbf6ea] sm:text-sm">
                    12 Exciting Opportunities · Endless Possibilities · One Unforgettable Day!
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. CLUBS & COLLABORATION (POSTER 2 & POSTER 3 INSPIRED) */}
          <section id="clubs" className="scroll-mt-24 space-y-8">
            {/* Part A: Children's Home & NGO Registration (Poster 2 Theme) */}
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#153264]/20 bg-[linear-gradient(180deg,#e9f5ff_0%,#fffdf8_100%)] p-6 shadow-lg sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-5 lg:col-span-5">
                  {/* Wooden Signpost Pills from Poster 2 */}
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-lg bg-[#153264] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      Support
                    </span>
                    <span className="rounded-lg bg-[#f5b027] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#153264]">
                      Register
                    </span>
                    <span className="rounded-lg bg-[#194696] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                      Empower
                    </span>
                  </div>

                  {/* Brush-style banner title */}
                  <div className="inline-block rounded-2xl bg-[#194696] px-5 py-3 text-white shadow-md">
                    <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                      Children’s Home &amp; NGO Registration
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-[#153264]/85 sm:text-base font-medium">
                    Rotaract Clubs — let’s build connections in our localities and bring more children into this celebration of dreams and opportunities.
                  </p>

                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d41367]">
                    One Club. One Effort. Countless Smiles!
                  </p>

                  <Link
                    to="/Tarang-Organization-Registrations"
                    className="inline-flex w-full min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-[#194696] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_5px_0_#f5b027] transition hover:-translate-y-0.5 hover:bg-[#153264] sm:w-auto"
                  >
                    Open Registration Form
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* 3 Steps framed like Poster 2's house roof card */}
                <div className="lg:col-span-7">
                  <div className="rounded-3xl border-[3px] border-[#153264] bg-white p-5 shadow-[0_12px_32px_rgba(21,50,100,0.1)] sm:p-6">
                    <div className="mb-4 flex items-center justify-between border-b-2 border-[#f5b027]/60 pb-3">
                      <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#194696]">
                        How Clubs Onboard Homes
                      </span>
                      <Heart size={18} className="fill-[#f5b027] text-[#153264]" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {REGISTRATION_STEPS.map((item) => (
                        <div
                          key={item.step}
                          className="rounded-2xl border border-[#153264]/15 bg-[#fbf6ea] p-4"
                        >
                          <span
                            className="text-2xl font-black text-[#f5b027] drop-shadow-[1px_1px_0px_#153264]"
                            style={{ fontFamily: "'Rye', serif" }}
                          >
                            {item.step}
                          </span>
                          <h3 className="mt-2 text-base font-extrabold text-[#153264]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#153264]/80 sm:text-sm">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. SPONSOR A CHILD — ₹599 (POSTER 4 THEME) */}
          <section
            id="sponsor"
            className="scroll-mt-24 relative overflow-hidden rounded-[2rem] border-2 border-[#153264]/20 bg-[linear-gradient(180deg,#e4f0fb_0%,#f7fbff_100%)] p-6 shadow-xl sm:p-10"
          >
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
              {/* Block 1: Intro + What Your Contribution Helps Provide (Mobile: above QR | Desktop: top-right) */}
              <div className="order-1 space-y-6 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1">
                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#d41367]">
                    A Small Contribution. A Bigger Smile.
                  </p>
                  <h2 className="text-3xl font-black uppercase leading-tight text-[#d41367] sm:text-4xl">
                    Provide Them a Day Full of Joy and Happiness!
                  </h2>
                  <p className="inline-block rounded-lg bg-[#f5b027]/25 px-3 py-1 text-sm font-extrabold text-[#b45309]">
                    *No Minimum / Maximum Contribution — sponsor one child, multiple children, or contribute any amount.
                  </p>
                </div>

                {/* What ₹599 provides */}
                <div className="space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#153264]">
                    What Your Contribution Helps Provide
                  </p>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {SPONSORSHIP_ITEMS.map((item) => {
                      const Icon = item.icon
                      return (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-[#153264]/15 bg-white p-4 shadow-2xs"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5b027]/20 text-[#153264]">
                              <Icon size={20} />
                            </div>
                            <h3 className="text-sm font-extrabold text-[#153264] sm:text-base">
                              {item.title}
                            </h3>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#153264]/80 sm:text-sm">
                            {item.desc}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              {/* Block 2: Royal Blue QR Frame matching Poster 4 (Mobile: 2nd | Desktop: top-left) */}
              <div className="order-2 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1">
                <div className="overflow-hidden rounded-3xl border-4 border-[#194696] bg-[#194696] p-5 text-white shadow-[0_18px_40px_rgba(25,70,150,0.28)] sm:p-6">
                  <div className="rounded-2xl bg-white p-4 text-center shadow-inner">
                    <img
                      src={qrDataUrl || '/tarang-payment-qr.png'}
                      alt={
                        effectiveAmount > 0
                          ? `Tarang UPI QR code for ₹${effectiveAmount.toLocaleString('en-IN')}`
                          : 'Tarang sponsorship payment QR code'
                      }
                      className="mx-auto h-52 w-52 object-contain sm:h-56 sm:w-56"
                    />
                  </div>

                  <div className="mt-5 text-center space-y-1">
                    <div className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                      {effectiveAmount > 0
                        ? `Rs. ${effectiveAmount.toLocaleString('en-IN')}`
                        : 'Any Amount'}
                    </div>
                    <div className="text-base font-extrabold uppercase tracking-[0.2em] text-sky-300 sm:text-lg">
                      {selectedTier === 'custom'
                        ? 'CUSTOM CONTRIBUTION'
                        : selectedTier === 1
                          ? 'PER KID'
                          : `FOR ${selectedTier} KIDS`}
                    </div>
                    <p className="pt-1 text-xs font-medium text-sky-100">
                      Scan via any UPI app or tap below on mobile
                    </p>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    <a
                      href={upiUrl}
                      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#f5b027] px-5 py-3 text-sm font-black uppercase tracking-wider text-[#153264] shadow-md transition hover:bg-amber-300"
                    >
                      <Smartphone size={17} />
                      {effectiveAmount > 0
                        ? `Pay ₹${effectiveAmount.toLocaleString('en-IN')} via UPI App`
                        : 'Open UPI App to Pay'}
                    </a>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy('UPI ID', UPI_ID)}
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-[#194696]"
                      >
                        {copiedKey === 'UPI ID' ? (
                          <>
                            <Check size={14} className="text-emerald-300" />
                            <span>UPI Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            <span>Copy UPI ID</span>
                          </>
                        )}
                      </button>

                      <a
                        href={qrDataUrl || '/tarang-payment-qr.png'}
                        download={
                          effectiveAmount > 0
                            ? `tarang-upi-qr-${effectiveAmount}.png`
                            : 'tarang-payment-qr.png'
                        }
                        className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-[#194696]"
                      >
                        <Download size={14} />
                        <span>Save QR</span>
                      </a>
                    </div>

                    <p className="text-center text-[11px] font-semibold text-sky-100/80 break-all">
                      UPI ID: {UPI_ID}
                    </p>
                  </div>
                </div>
              </div>

              {/* Block 3: Choose Your Contribution (Mobile: just below QR | Desktop: below Block 1 on right) */}
              <div className="order-3 space-y-3 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-2">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#153264]/70">
                  Choose Your Contribution (Updates QR &amp; UPI Amount)
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {CHILD_TIERS.map((tier) => {
                    const active = selectedTier === tier.count
                    return (
                      <button
                        key={tier.count}
                        type="button"
                        onClick={() => {
                          setSelectedTier(tier.count)
                          setCustomAmount('')
                        }}
                        aria-pressed={active}
                        className={`rounded-2xl border-2 px-3 py-2.5 text-left transition ${active
                            ? 'border-[#194696] bg-[#194696] text-white shadow-md'
                            : 'border-[#153264]/15 bg-white text-[#153264] hover:border-[#194696]/50'
                          }`}
                      >
                        <div
                          className={`text-[11px] font-bold ${active ? 'text-sky-200' : 'text-slate-500'
                            }`}
                        >
                          {tier.label}
                        </div>
                        <div className="text-lg font-black">{tier.amount}</div>
                      </button>
                    )
                  })}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <label htmlFor="custom-sponsorship-amount" className="text-xs font-extrabold text-[#153264] shrink-0">
                    Or enter custom amount (₹):
                  </label>
                  <div className="relative flex-1 sm:max-w-56">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-black text-[#194696]">
                      ₹
                    </span>
                    <input
                      id="custom-sponsorship-amount"
                      type="number"
                      min="1"
                      step="1"
                      inputMode="numeric"
                      placeholder="e.g. 1500"
                      value={customAmount}
                      onFocus={() => setSelectedTier('custom')}
                      onChange={(event) => {
                        setSelectedTier('custom')
                        setCustomAmount(event.target.value)
                      }}
                      className={`w-full rounded-xl border-2 bg-white py-2 pl-8 pr-3 text-sm font-bold text-[#153264] outline-none transition ${selectedTier === 'custom'
                          ? 'border-[#194696] ring-2 ring-[#194696]/15'
                          : 'border-[#153264]/15 focus:border-[#194696]'
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Block 4: Bank details compact card (Mobile: 4th | Desktop: bottom-left) */}
              <div className="order-4 rounded-3xl border border-[#153264]/15 bg-white p-4 shadow-sm sm:p-5 space-y-2.5 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:row-span-2">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#194696]">
                  Bank Transfer Details
                </p>
                <div className="space-y-2 text-xs sm:text-sm">
                  {BANK_DETAILS.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#f4f8fd] px-3 py-2"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          {detail.label}
                        </span>
                        <span className="font-bold text-[#153264] break-words">
                          {detail.value}
                        </span>
                      </div>
                      {detail.copyValue && (
                        <button
                          type="button"
                          onClick={() => handleCopy(detail.label, detail.copyValue)}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#153264]/20 bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#153264] transition hover:border-[#194696] hover:bg-[#194696] hover:text-white"
                          aria-label={`Copy ${detail.label}`}
                        >
                          {copiedKey === detail.label ? (
                            <>
                              <Check size={12} className="text-emerald-600" />
                              <span className="text-emerald-600">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={12} />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Block 5: Tagline (Mobile: 5th | Desktop: bottom-right) */}
              <p
                className="order-5 pt-1 text-center text-3xl font-bold text-[#153264] sm:text-4xl lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-3 lg:text-left"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                A small gesture for their smiles!
              </p>
            </div>
          </section>

          {/* 5. COLLABORATE WITH US (POSTER 3 TORN-NOTE THEME + DESIGN & PR PARTNER CLUBS) */}
          <section id="collaborate" className="scroll-mt-24 space-y-8">
            <div className="space-y-5">
              <div className="text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#194696]">
                  Collaborate With Us
                </p>
                <h3 className="mt-1 text-2xl font-black text-[#153264] sm:text-3xl">
                  Host Clubs, Partner Clubs &amp; Ambassadors
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {PARTNER_ROLES.map((role) => {
                  const Icon = role.icon
                  return (
                    <div
                      key={role.badge}
                      className={`relative rounded-2xl border-2 border-[#e4dac3] bg-[#fbf6ea] p-6 shadow-[0_14px_30px_rgba(21,50,100,0.1)] transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${role.tilt}`}
                    >
                      {/* Metallic paperclip accent matching Poster 3 */}
                      <div className="absolute -top-3.5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 bg-white shadow-sm">
                        <Paperclip size={16} className="text-slate-600" />
                      </div>

                      <div className="flex items-center gap-2">
                        <PaperPlaneSvg className={`h-5 w-5 ${role.planeColor}`} />
                        <span
                          className={`text-lg font-black tracking-wide ${role.tagColor}`}
                        >
                          {role.badge}
                        </span>
                      </div>

                      <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#153264]/15 bg-white px-3 py-1.5 text-xs font-extrabold text-[#153264]">
                        <Icon size={14} className="text-[#f5b027]" />
                        {role.highlight}
                      </div>

                      <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#153264]/90">
                        {role.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#194696]" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>

              {/* Partner Clubs — Design & PR (all club logos in the same div) */}
              <div className="pt-4">
                <div className="mx-auto max-w-4xl text-center">
                  <span className="inline-block rounded-full bg-[#5b8ec9]/20 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.22em] text-[#194696]">
                    Partner Clubs
                  </span>

                  <div className="relative mt-4">
                    <div className="relative z-10 mx-auto -mb-3.5 inline-block rounded-2xl border-2 border-[#f5b027] bg-[#153264] px-6 py-2 shadow-md">
                      <span className="text-sm font-black tracking-wide text-white sm:text-base">
                        Design &amp; PR
                      </span>
                    </div>

                    <div className="rounded-[2rem] border-[3px] border-[#153264] bg-[#fffdf8] p-1 shadow-[0_14px_34px_rgba(21,50,100,0.1)]">
                      <div className="flex flex-col items-center justify-center gap-6 rounded-[1.7rem] border-[3px] border-[#f5b027] bg-white px-5 py-8 sm:px-8 md:flex-row md:flex-wrap md:gap-10 md:px-10">
                        <img
                          src="/assets/Events/tarang/ssmrv-logo.png"
                          alt="Rotaract Club of S.S.M.R.V. College"
                          className="h-auto w-[78%] max-w-[270px] object-contain md:h-20 md:w-auto md:max-w-[220px]"
                        />
                        <span
                          aria-hidden="true"
                          className="h-px w-28 bg-[#153264]/15 md:h-14 md:w-px"
                        />
                        <img
                          src="/assets/Events/tarang/bangalore-high-grounds-logo.png"
                          alt="Rotaract Club of Bangalore High Grounds"
                          className="h-auto w-[68%] max-w-[240px] object-contain md:h-20 md:w-auto md:max-w-[210px]"
                        />
                        <span
                          aria-hidden="true"
                          className="h-px w-28 bg-[#153264]/15 md:h-14 md:w-px"
                        />
                        <img
                          src="/assets/Events/tarang/nmims-logo.png"
                          alt="Rotaract Club of NMIMS"
                          className="h-auto w-[72%] max-w-[250px] object-contain md:h-20 md:w-auto md:max-w-[200px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 5. DEEP NAVY LEADERSHIP & CONTACT FOOTER BAR (MATCHING POSTER 2 & 4) */}
        <footer id="team" className="scroll-mt-24 bg-[#13346b] text-white">
          <div className="h-1.5 bg-linear-to-r from-[#f5b027] via-sky-400 to-[#d41367]" />

          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
            <div className="flex flex-col gap-2 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#f5b027]">
                  For Sponsorship &amp; Event Details
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                  Team Tarang · R.Y. 2026–27
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-200/80">
                Rotaract District 3191
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM_TARANG.map((person) => (
                <div
                  key={person.name}
                  className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-4 space-y-3"
                >
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#f5b027]">
                      {person.role}
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-white">{person.name}</p>
                  </div>

                  {person.phone ? (
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={`tel:${person.phoneRaw}`}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold text-white transition hover:bg-white hover:text-[#13346b]"
                      >
                        <Phone size={12} className="text-[#f5b027]" />
                        {person.phone}
                      </a>
                      <a
                        href={`https://wa.me/${person.waRaw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/20 p-2 text-emerald-300 transition hover:bg-emerald-500 hover:text-white"
                        title={`WhatsApp ${person.name}`}
                        aria-label={`WhatsApp ${person.name}`}
                      >
                        <MessageCircle size={15} />
                      </a>
                    </div>
                  ) : (
                    <p className="text-xs font-semibold text-sky-200/75">District Leadership</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
