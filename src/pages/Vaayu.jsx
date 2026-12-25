import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Lock,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import VaayuSpaceCanvas from '../components/vaayu/VaayuSpaceCanvas.jsx'

/* ─────────────────────────────────────────────────────────────────────────────
   CONFIGURATION — Single source of truth for external links & asset paths
───────────────────────────────────────────────────────────────────────────── */
const VAAYU_CONFIG = {
  registrationFormUrl: 'https://go.rotaract3191.org/vaayu',
  joinTeamFormUrl: 'https://forms.gle/YOUR_JOIN_TEAM_LINK',
  mainSiteUrl: '/',
  eventStartIso: '2027-03-13T09:00:00+05:30',
  assets: {
    vaayuLogo: '/assets/brand-centre/2026-27/event-logos/Vaayu.png',
    rotaract3191Dark: '/assets/brand-centre/2026-27/Rotaract 3191 Masterbrand - White.png',
    rotary3191Dark: '/assets/brand-centre/2026-27/Rotary 3191 Masterbrand - White & Gold.png',
    createLastingImpact: '/assets/brand-centre/2026-27/Create Lasting Impact - Plain.png',
    preloaderVideo: '/assets/Events/vaayu/vaayu-preloader.mp4',
  },
}

const VAAYU_THEME_CSS = `
  :root {
    /* Poster 1: Navy / Ice */
    --vaayu-navy-deep: #0A1D42;
    --vaayu-navy-mid: #1F4E8C;
    --vaayu-ice: #C8D8EA;
    --vaayu-white: #F5F8FC;

    /* Poster 2: Graphite / Silver */
    --vaayu-black: #111316;
    --vaayu-graphite: #2B3038;
    --vaayu-slate: #5E646E;
    --vaayu-silver: #A9B0B8;
    --vaayu-frost: #DDDAD2;

    /* Shared Gold */
    --vaayu-gold-dark: #9E6B1F;
    --vaayu-gold: #D6A034;
    --vaayu-gold-light: #F3D58D;

    /* 3D Highlights stage offsets */
    --vaayu-card-step: 175px;
    --vaayu-card-far: 320px;
  }

  @media (min-width: 640px) {
    :root {
      --vaayu-card-step: 295px;
      --vaayu-card-far: 540px;
    }
  }

  @media (min-width: 1024px) {
    :root {
      --vaayu-card-step: 365px;
      --vaayu-card-far: 670px;
    }
  }

  @keyframes vaayuSpinSlow { to { transform: rotate(360deg); } }
  @keyframes vaayuSpinReverse { to { transform: rotate(-360deg); } }
  @keyframes vaayuWindStream {
    0% { stroke-dashoffset: 1600; opacity: 0.25; }
    50% { opacity: 0.7; }
    100% { stroke-dashoffset: 0; opacity: 0.25; }
  }
  @keyframes vaayuWindDrift {
    0%, 100% { transform: translate3d(-1.5%, 0, 0); }
    50% { transform: translate3d(1.5%, -6px, 0); }
  }
  @keyframes vaayuSealBreathe {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.025); }
  }
  @keyframes vaayuSheenSweep {
    0% { transform: translateX(-140%) skewX(-18deg); }
    45%, 100% { transform: translateX(240%) skewX(-18deg); }
  }
  @keyframes vaayuDigitIn {
    0% {
      opacity: 0;
      transform: translate3d(0, 90%, 0);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
  }
  @keyframes vaayuDigitOut {
    0% {
      opacity: 1;
      transform: translate3d(0, 0, 0);
    }
    100% {
      opacity: 0;
      transform: translate3d(0, -90%, 0);
    }
  }

  .vaayu-wind-path-1 {
    stroke-dasharray: 280 180 120 220;
    animation: vaayuWindStream 11s linear infinite;
  }
  .vaayu-wind-path-2 {
    stroke-dasharray: 200 240 160 180;
    animation: vaayuWindStream 15s linear infinite reverse;
  }
  .vaayu-wind-path-3 {
    stroke-dasharray: 340 200 90 210;
    animation: vaayuWindStream 13s linear infinite;
  }
  .vaayu-wind-layer {
    animation: vaayuWindDrift 10s ease-in-out infinite;
  }
  .vaayu-hero-seal {
    animation: vaayuSealBreathe 9s ease-in-out infinite;
  }
  .vaayu-digit-in {
    animation: vaayuDigitIn 340ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    will-change: transform, opacity;
  }
  .vaayu-digit-out {
    animation: vaayuDigitOut 300ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    will-change: transform, opacity;
  }
  .vaayu-deal-sheen::after {
    content: "";
    position: absolute;
    inset: 0;
    width: 42%;
    background: linear-gradient(90deg, transparent, rgba(243, 213, 141, 0.18), transparent);
    animation: vaayuSheenSweep 4.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
    pointer-events: none;
  }
  .vaayu-specular-host .vaayu-specular-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(
      360px circle at var(--mx, 50%) var(--my, 50%),
      rgba(200, 216, 234, 0.12),
      rgba(214, 160, 52, 0.08) 40%,
      transparent 72%
    );
    transition: opacity 260ms ease;
  }
  .vaayu-specular-host:hover .vaayu-specular-layer {
    opacity: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    .vaayu-reveal,
    .vaayu-deal-sheen::after,
    .vaayu-wind-path-1,
    .vaayu-wind-path-2,
    .vaayu-wind-path-3,
    .vaayu-wind-layer,
    .vaayu-hero-seal,
    .vaayu-digit-in {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
      animation: none !important;
    }
    .vaayu-digit-out {
      display: none !important;
    }
  }
`

const NAV_LINKS = [
  { label: 'What is Vaayu', href: '#what-is-vaayu' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Passes', href: '#passes' },
  { label: 'Team Vaayu', href: '#team-vaayu' },
]

const HIGHLIGHTS = [
  { index: '01', name: 'Zonal Roll Call' },
  { index: '02', name: 'Club Presentation' },
  { index: '03', name: 'Handmade Banner Competition' },
  { index: '04', name: 'House of Friendship' },
  { index: '05', name: 'Entertainment' },
  { index: '06', name: 'Business Session' },
]

const TEAM_CONTACTS = [
  {
    name: 'Rtn. Rtr. Anirudh G Kulkarni',
    role: 'District Rotaract Representative',
  },
  {
    name: 'PP. Rtr. Ajay Kumar S',
    role: 'Vaayu - Chairperson',
    phoneDisplay: '+91 94832 36873',
    phoneHref: 'tel:+919483236873',
    waRaw: '919483236873',
  },
  {
    name: 'IPP. Rtr. Gowtham J. Kumar',
    role: 'Vaayu - Co Chairperson',
    phoneDisplay: '+91 94812 53518',
    phoneHref: 'tel:+919481253518',
    waRaw: '919481253518',
  },
  {
    name: 'Rtr. Laasya Bhagawan',
    role: 'Vaayu - Secretary',
    phoneDisplay: '+91 79 7541 6929',
    phoneHref: 'tel:+917975416929',
    waRaw: '917975416929',
  },
  {
    name: 'Rtr. Mrudula R',
    role: 'Vaayu - Joint Secretary',
    phoneDisplay: '+91 8073 164 227',
    phoneHref: 'tel:+918073164227',
    waRaw: '918073164227',
  },
]

function computeTimeRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  }
}

function handleSpecularMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`vaayu-reveal ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
        transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function HighlightGlyph({ index, strokeColor }) {
  const common = {
    stroke: strokeColor,
    strokeWidth: '1.35',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    fill: 'none',
  }

  if (index === '01') {
    // Zonal Roll Call — Squadron Compass & Wings
    return (
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <circle cx="48" cy="48" r="36" {...common} strokeDasharray="3 5" opacity="0.55" />
        <circle cx="48" cy="48" r="24" {...common} opacity="0.8" />
        <polygon points="48,14 55,41 82,48 55,55 48,82 41,55 14,48 41,41" {...common} />
        <circle cx="48" cy="48" r="4" {...common} />
      </svg>
    )
  }
  if (index === '02') {
    // Club Presentation — Architectural Lectern & Stage Frame
    return (
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <rect x="16" y="20" width="64" height="42" {...common} opacity="0.85" />
        <line x1="26" y1="34" x2="70" y2="34" {...common} opacity="0.55" />
        <polygon points="48,40 57,54 39,54" {...common} />
        <line x1="48" y1="62" x2="48" y2="76" {...common} />
        <line x1="30" y1="76" x2="66" y2="76" {...common} />
      </svg>
    )
  }
  if (index === '03') {
    // Handmade Banner Competition — Heritage Heraldic Standard
    return (
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <line x1="22" y1="18" x2="74" y2="18" {...common} />
        <path d="M28 18 V68 L48 79 L68 68 V18" {...common} />
        <circle cx="48" cy="43" r="11" {...common} />
        <path d="M48 27 V59 M32 43 H64" {...common} opacity="0.65" />
      </svg>
    )
  }
  if (index === '04') {
    // House of Friendship — Interlocked Rotary/Fellowship Rings
    return (
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <circle cx="38" cy="48" r="19" {...common} />
        <circle cx="58" cy="48" r="19" {...common} />
        <circle cx="48" cy="48" r="34" {...common} strokeDasharray="2 6" opacity="0.45" />
      </svg>
    )
  }
  if (index === '05') {
    // Entertainment — Harmonic Spotlight Rays
    return (
      <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
        <circle cx="48" cy="48" r="28" {...common} opacity="0.45" />
        <path d="M22 50 Q34 26 48 50 T74 50" {...common} />
        <path d="M26 60 Q37 42 48 60 T70 60" {...common} opacity="0.7" />
        <polygon points="48,18 52,26 44,26" {...common} />
      </svg>
    )
  }
  // 06 — Business Session: Precision Charter & Quorum Lines
  return (
    <svg viewBox="0 0 96 96" className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden="true">
      <polygon points="48,16 76,32 76,64 48,80 20,64 20,32" {...common} />
      <polygon points="48,28 65,38 65,58 48,68 31,58 31,38" {...common} opacity="0.65" />
      <line x1="48" y1="16" x2="48" y2="80" {...common} opacity="0.4" />
    </svg>
  )
}

function AviationJetContrails({ side = 'left' }) {
  const flip = side === 'right' ? 'scale(-1, 1)' : undefined
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 140"
      className="h-24 w-32 text-[var(--vaayu-navy-deep)] opacity-75 sm:h-32 sm:w-44"
      style={{ transform: flip }}
      fill="none"
    >
      <path d="M18 128 L108 38" stroke="url(#vaayuContrailGrad)" strokeWidth="2.4" />
      <path d="M62 126 L142 46" stroke="url(#vaayuContrailGrad)" strokeWidth="2.4" />
      <path d="M114 32 L103 40 L108 43 L106 49 L115 39 L120 40 L114 32Z" fill="var(--vaayu-navy-deep)" />
      <path d="M148 40 L137 48 L142 51 L140 57 L149 47 L154 48 L148 40Z" fill="var(--vaayu-navy-deep)" />
      <defs>
        <linearGradient id="vaayuContrailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1F4E8C" stopOpacity="0" />
          <stop offset="100%" stopColor="#0A1D42" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function HeroWindLayer() {
  return (
    <div
      aria-hidden="true"
      className="vaayu-wind-layer pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        <path
          d="M-120 180 C 240 90, 560 270, 960 150 C 1220 75, 1380 140, 1580 110"
          className="vaayu-wind-path-1"
          stroke="rgba(200, 216, 234, 0.28)"
          strokeWidth="1.5"
        />
        <path
          d="M-140 280 C 280 350, 620 150, 1020 260 C 1260 320, 1420 230, 1600 260"
          className="vaayu-wind-path-2"
          stroke="rgba(214, 160, 52, 0.24)"
          strokeWidth="1.4"
        />
        <path
          d="M-100 410 C 310 310, 680 480, 1080 360 C 1290 295, 1430 390, 1600 355"
          className="vaayu-wind-path-3"
          stroke="rgba(200, 216, 234, 0.32)"
          strokeWidth="1.7"
        />
        <path
          d="M-120 530 C 260 610, 640 420, 1040 535 C 1280 600, 1420 495, 1580 520"
          className="vaayu-wind-path-1"
          stroke="rgba(31, 78, 140, 0.52)"
          strokeWidth="2"
        />
        <path
          d="M-100 640 C 320 560, 720 690, 1140 605 C 1340 565, 1460 630, 1600 615"
          className="vaayu-wind-path-2"
          stroke="rgba(243, 213, 141, 0.2)"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  )
}

export default function Vaayu() {
  const [revealed, setRevealed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [countdownState, setCountdownState] = useState(() => {
    const initial = computeTimeRemaining(VAAYU_CONFIG.eventStartIso)
    return { current: initial, prev: initial }
  })
  const [scrollProgress, setScrollProgress] = useState(0)

  // Highlights interactive 3D card stage
  const [highlightIndex, setHighlightIndex] = useState(0)
  const [reducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  const styleRef = useRef(null)
  const passesRef = useRef(null)
  const swipeStartXRef = useRef(null)
  const heroSectionRef = useRef(null)
  const heroBackdropRef = useRef(null)
  const heroFrameRef = useRef(null)
  const aboutSectionRef = useRef(null)
  const aboutFrameRef = useRef(null)
  const aboutContentRef = useRef(null)
  const highlightsSectionRef = useRef(null)
  const highlightsFrameRef = useRef(null)
  const highlightCardRefs = useRef([])
  const lastHighlightIndexRef = useRef(0)
  const passesBackdropRef = useRef(null)
  const passesFrameRef = useRef(null)
  const passesContentRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (document.getElementById('vaayu-theme-css')) return undefined
    const el = document.createElement('style')
    el.id = 'vaayu-theme-css'
    el.textContent = VAAYU_THEME_CSS
    document.head.appendChild(el)
    styleRef.current = el
    return () => {
      if (styleRef.current) styleRef.current.remove()
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = revealed ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [revealed])

  useEffect(() => {
    const interval = setInterval(() => {
      const next = computeTimeRemaining(VAAYU_CONFIG.eventStartIso)
      setCountdownState((state) => ({
        prev: state.current,
        current: next,
      }))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setScrollProgress(pct)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Framed Page Transition: scroll-driven expand/contract choreography for Hero -> What is Vaayu
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return undefined
    }

    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)

    let rafId = 0
    let running = false

    const state = {
      heroScale: 1,
      heroOpacity: 1,
      heroBackdrop: 0,
      aboutScale: 0.9,
      aboutY: 24,
      contentY: 24,
      contentOpacity: 0.35,
      highlightsScale: 1,
      highlightsOpacity: 1,
      passesScale: 0.88,
      passesY: 26,
      passesContentY: 30,
      passesContentOpacity: 0.25,
      passesBackdrop: 0.92,
      cardsFloat: 0,
    }
    const target = { ...state }

    function computeTargets() {
      const vh = window.innerHeight || 800
      const vw = window.innerWidth || 1280

      // 1. Hero smoothly frames down (1.0 -> 0.90) as user scrolls toward What is Vaayu
      if (heroSectionRef.current) {
        const hRect = heroSectionRef.current.getBoundingClientRect()
        const exitProgress = clamp01(-hRect.top / Math.max(hRect.height * 0.72, 1))
        const easedExit = easeOutCubic(exitProgress)
        target.heroScale = 1 - easedExit * 0.1
        target.heroOpacity = 1 - easedExit * 0.16
        target.heroBackdrop = clamp01(exitProgress * 2.2) * 0.95
      }

      // 2. What is Vaayu enters framed (0.88) -> expands full-bleed (1.0) -> frames back (0.90)
      if (aboutSectionRef.current) {
        const aRect = aboutSectionRef.current.getBoundingClientRect()
        const enterT = clamp01((vh - aRect.top) / (vh * 0.82))
        const easedEnter = easeOutCubic(enterT)

        const exitThreshold = vh * 0.65
        const exitT =
          aRect.bottom < exitThreshold
            ? clamp01((exitThreshold - aRect.bottom) / (vh * 0.55))
            : 0
        const easedExit = easeOutCubic(exitT)

        target.aboutScale = 0.88 + easedEnter * 0.12 - easedExit * 0.1
        target.aboutY = (1 - easedEnter) * 26 - easedExit * 18
        target.contentY = (1 - easedEnter) * 30
        target.contentOpacity = 0.25 + easedEnter * 0.75
      }

      // 3. Highlights 3D stage: continuous vertical scroll moves cards smoothly right-to-left (0 -> 5)
      if (highlightsSectionRef.current) {
        const secEl = highlightsSectionRef.current
        const secRect = secEl.getBoundingClientRect()
        const stickyTop = vw >= 640 ? 72 : 64
        const maxTravel = Math.max(secEl.offsetHeight - (vh - stickyTop), 1)
        const travel = clamp01((stickyTop - secRect.top) / maxTravel)
        target.cardsFloat = travel * (HIGHLIGHTS.length - 1)

        const rounded = Math.round(target.cardsFloat)
        if (rounded !== lastHighlightIndexRef.current) {
          lastHighlightIndexRef.current = rounded
          setHighlightIndex(rounded)
        }
      }

      // 4. Passes section mirrors Hero -> About Vaayu framed transition
      if (passesRef.current) {
        const pRect = passesRef.current.getBoundingClientRect()
        const enterT = clamp01((vh - pRect.top) / (vh * 0.82))
        const easedEnter = easeOutCubic(enterT)

        const exitThreshold = vh * 0.65
        const exitT =
          pRect.bottom < exitThreshold
            ? clamp01((exitThreshold - pRect.bottom) / (vh * 0.55))
            : 0
        const easedExit = easeOutCubic(exitT)

        target.passesScale = 0.88 + easedEnter * 0.12 - easedExit * 0.1
        target.passesY = (1 - easedEnter) * 26 - easedExit * 18
        target.passesContentY = (1 - easedEnter) * 30
        target.passesContentOpacity = 0.25 + easedEnter * 0.75
        target.passesBackdrop = clamp01((1 - target.passesScale) * 10) * 0.92

        // Highlights frames smoothly out as Passes climbs into view
        target.highlightsScale = 1 - easedEnter * 0.09
        target.highlightsOpacity = 1 - easedEnter * 0.16
      }
    }

    function applyDom() {
      const vw = window.innerWidth || 1280
      const stepPx = vw < 640 ? 185 : vw < 1024 ? 305 : 375

      if (heroBackdropRef.current) {
        heroBackdropRef.current.style.opacity = state.heroBackdrop.toFixed(4)
      }
      if (heroFrameRef.current) {
        heroFrameRef.current.style.transform = `scale3d(${state.heroScale.toFixed(4)}, ${state.heroScale.toFixed(4)}, 1)`
        heroFrameRef.current.style.opacity = state.heroOpacity.toFixed(4)
      }
      if (aboutFrameRef.current) {
        aboutFrameRef.current.style.transform = `translate3d(0, ${state.aboutY.toFixed(2)}px, 0) scale3d(${state.aboutScale.toFixed(4)}, ${state.aboutScale.toFixed(4)}, 1)`
      }
      if (aboutContentRef.current) {
        aboutContentRef.current.style.transform = `translate3d(0, ${state.contentY.toFixed(2)}px, 0)`
        aboutContentRef.current.style.opacity = state.contentOpacity.toFixed(4)
      }
      if (highlightsFrameRef.current) {
        highlightsFrameRef.current.style.transform = `scale3d(${state.highlightsScale.toFixed(4)}, ${state.highlightsScale.toFixed(4)}, 1)`
        highlightsFrameRef.current.style.opacity = state.highlightsOpacity.toFixed(4)
      }
      if (passesBackdropRef.current) {
        passesBackdropRef.current.style.opacity = state.passesBackdrop.toFixed(4)
      }
      if (passesFrameRef.current) {
        passesFrameRef.current.style.transform = `translate3d(0, ${state.passesY.toFixed(2)}px, 0) scale3d(${state.passesScale.toFixed(4)}, ${state.passesScale.toFixed(4)}, 1)`
      }
      if (passesContentRef.current) {
        passesContentRef.current.style.transform = `translate3d(0, ${state.passesContentY.toFixed(2)}px, 0)`
        passesContentRef.current.style.opacity = state.passesContentOpacity.toFixed(4)
      }

      for (let i = 0; i < HIGHLIGHTS.length; i++) {
        const cardEl = highlightCardRefs.current[i]
        if (!cardEl) continue
        const rawOffset = i - state.cardsFloat
        const absOff = Math.abs(rawOffset)
        const clamped = Math.max(-2.2, Math.min(2.2, rawOffset))

        const xPx = clamped * stepPx
        const zPx = -Math.min(absOff, 2) * 145
        const rotY = -Math.max(-52, Math.min(52, clamped * 36))
        const sc = 1 - Math.min(absOff, 2) * 0.16

        let op = 1 - absOff * 0.14
        if (absOff > 1) {
          op = Math.max(0, 0.86 * (1 - (absOff - 1) / 0.85))
        }

        cardEl.style.transform = `translate3d(calc(-50% + ${xPx.toFixed(1)}px), -50%, ${zPx.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale3d(${sc.toFixed(4)}, ${sc.toFixed(4)}, 1)`
        cardEl.style.opacity = op.toFixed(4)
        cardEl.style.zIndex = String(Math.round(40 - Math.min(absOff, 3) * 10))
        cardEl.style.pointerEvents = absOff <= 1.35 ? 'auto' : 'none'
      }
    }

    function step() {
      computeTargets()
      const lerp = 0.16
      let settled = true
      const keys = Object.keys(state)
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i]
        const diff = target[k] - state[k]
        if (Math.abs(diff) > 0.0006) {
          state[k] += diff * lerp
          settled = false
        } else {
          state[k] = target[k]
        }
      }
      applyDom()
      if (!settled) {
        rafId = requestAnimationFrame(step)
      } else {
        running = false
      }
    }

    function kick() {
      if (!running) {
        running = true
        rafId = requestAnimationFrame(step)
      }
    }

    // Initialize immediately without flash
    computeTargets()
    Object.assign(state, target)
    applyDom()

    window.addEventListener('scroll', kick, { passive: true })
    window.addEventListener('resize', kick, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', kick)
      window.removeEventListener('resize', kick)
    }
  }, [])

  useEffect(() => {
    if (!drawerOpen) return undefined
    function onKeyDown(e) {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  function scrollToHighlight(idx) {
    const clampedIdx = Math.max(0, Math.min(HIGHLIGHTS.length - 1, idx))
    if (reducedMotion || !highlightsSectionRef.current) {
      setHighlightIndex(clampedIdx)
      return
    }
    const secEl = highlightsSectionRef.current
    const rect = secEl.getBoundingClientRect()
    const vw = window.innerWidth || 1280
    const vh = window.innerHeight || 800
    const stickyTop = vw >= 640 ? 72 : 64
    const maxTravel = Math.max(secEl.offsetHeight - (vh - stickyTop), 1)
    const sectionTopDoc = window.scrollY + rect.top
    const targetY =
      sectionTopDoc - stickyTop + (clampedIdx / (HIGHLIGHTS.length - 1)) * maxTravel
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  function handleAdvanceHighlight() {
    if (highlightIndex >= HIGHLIGHTS.length - 1) {
      // Completed all 6 cards -> scroll smoothly to Registration / Passes
      passesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      scrollToHighlight(highlightIndex + 1)
    }
  }

  function handlePrevHighlight() {
    scrollToHighlight(highlightIndex - 1)
  }

  function handleHighlightPointerDown(e) {
    swipeStartXRef.current = e.clientX
  }

  function handleHighlightPointerUp(e) {
    if (swipeStartXRef.current === null) return
    const deltaX = e.clientX - swipeStartXRef.current
    swipeStartXRef.current = null
    if (Math.abs(deltaX) < 42) return
    if (deltaX < 0) {
      handleAdvanceHighlight()
    } else {
      handlePrevHighlight()
    }
  }

  return (
    <div
      id="top"
      className="relative min-h-screen w-full antialiased selection:bg-[var(--vaayu-gold)]/30 selection:text-white"
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        color: 'var(--vaayu-white)',
        overflowX: 'clip',
      }}
    >
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <title>VAAYU — 4th Annual District Rotaract Conference | Rotaract District 3191</title>

      <VaayuSpaceCanvas
        logoSrc={VAAYU_CONFIG.assets.vaayuLogo}
        videoSrc={VAAYU_CONFIG.assets.preloaderVideo}
        revealed={revealed}
        onReveal={() => setRevealed(true)}
      />

      {/* Revealed Page Layer */}
      <div
        className="relative z-10"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? 'none' : 'scale(0.94)',
          transition:
            'opacity 850ms cubic-bezier(0.16, 1, 0.3, 1), transform 950ms cubic-bezier(0.16, 1, 0.3, 1)',
          pointerEvents: revealed ? 'auto' : 'none',
        }}
      >
        {/* ───────────────────────────────────────────────────────────────────
            STICKY NAVIGATION BAR
        ─────────────────────────────────────────────────────────────────── */}
        <header
          className="sticky top-0 z-40 border-b backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(17, 19, 22, 0.92)',
            borderColor: 'var(--vaayu-graphite)',
          }}
        >
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
            <a href="#top" className="flex min-w-0 items-center gap-3 sm:gap-4">
              <img
                src={VAAYU_CONFIG.assets.rotaract3191Dark}
                alt="Rotaract District 3191"
                className="h-7 w-auto shrink-0 object-contain sm:h-8"
              />
              <span
                aria-hidden="true"
                className="h-5 w-px shrink-0"
                style={{ backgroundColor: 'var(--vaayu-graphite)' }}
              />
              <img
                src={VAAYU_CONFIG.assets.vaayuLogo}
                alt="VAAYU"
                className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] sm:h-12 sm:w-12"
              />
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Vaayu navigation" className="hidden items-center gap-1 lg:flex xl:gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 text-xs font-medium tracking-wide text-[var(--vaayu-ice)] transition-colors hover:text-[var(--vaayu-gold-light)]"
                >
                  {item.label}
                </a>
              ))}

              <a
                href={VAAYU_CONFIG.joinTeamFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium tracking-wide text-[var(--vaayu-ice)] transition-colors hover:text-[var(--vaayu-gold-light)]"
              >
                Join Team Vaayu
                <ArrowUpRight size={13} style={{ color: 'var(--vaayu-gold)' }} />
              </a>

              <span
                aria-hidden="true"
                className="mx-1 h-4 w-px"
                style={{ backgroundColor: 'var(--vaayu-graphite)' }}
              />

              <Link
                to={VAAYU_CONFIG.mainSiteUrl}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium tracking-wide text-[var(--vaayu-silver)] transition-colors hover:text-white"
              >
                <ArrowLeft size={13} />
                Back to Main Site
              </Link>

              <a
                href={VAAYU_CONFIG.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex min-h-[40px] items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                style={{
                  backgroundColor: 'var(--vaayu-gold)',
                  color: 'var(--vaayu-black)',
                }}
              >
                Register for Vaayu
              </a>
            </nav>

            {/* Mobile Menu Trigger (>= 44x44px) */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--vaayu-graphite)] bg-[var(--vaayu-black)] text-[var(--vaayu-white)] transition-colors hover:border-[var(--vaayu-gold)] lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Scroll Progress Hairline */}
          <div className="h-[2px] w-full" style={{ backgroundColor: 'var(--vaayu-graphite)' }}>
            <div
              className="h-full"
              style={{
                width: `${scrollProgress}%`,
                background:
                  'linear-gradient(90deg, var(--vaayu-navy-mid), var(--vaayu-ice) 45%, var(--vaayu-gold))',
              }}
            />
          </div>
        </header>

        {/* Mobile Slide-Over Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              aria-hidden="true"
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#111316]/85"
            />
            <aside
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between border-l border-[var(--vaayu-graphite)] bg-[var(--vaayu-black)] p-5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--vaayu-graphite)] pb-4">
                  <img
                    src={VAAYU_CONFIG.assets.vaayuLogo}
                    alt="VAAYU"
                    className="h-11 w-11 object-contain"
                  />
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[var(--vaayu-graphite)] text-[var(--vaayu-white)]"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-4 flex flex-col divide-y divide-[var(--vaayu-graphite)]">
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex min-h-[48px] items-center justify-between text-sm font-medium text-[var(--vaayu-ice)] transition-colors hover:text-[var(--vaayu-gold-light)]"
                    >
                      <span>{item.label}</span>
                    </a>
                  ))}
                  <a
                    href={VAAYU_CONFIG.joinTeamFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDrawerOpen(false)}
                    className="flex min-h-[48px] items-center justify-between text-sm font-medium text-[var(--vaayu-ice)] transition-colors hover:text-[var(--vaayu-gold-light)]"
                  >
                    <span>Join Team Vaayu</span>
                    <ArrowUpRight size={15} style={{ color: 'var(--vaayu-gold)' }} />
                  </a>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--vaayu-graphite)] pt-4">
                <a
                  href={VAAYU_CONFIG.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center px-4 py-3 text-xs font-bold uppercase tracking-[0.16em]"
                  style={{
                    backgroundColor: 'var(--vaayu-gold)',
                    color: 'var(--vaayu-black)',
                  }}
                >
                  Register for Vaayu
                </a>
                <Link
                  to={VAAYU_CONFIG.mainSiteUrl}
                  onClick={() => setDrawerOpen(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[var(--vaayu-graphite)] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--vaayu-ice)]"
                >
                  <ArrowLeft size={14} />
                  Back to Main Site
                </Link>
              </div>
            </aside>
          </div>
        )}

        {/* ───────────────────────────────────────────────────────────────────
            HERO SECTION — Wind Backdrop, Right/Mobile-Inline Seal, 2-Digit Countdown & Dates Below
        ─────────────────────────────────────────────────────────────────── */}
        <section ref={heroSectionRef} className="relative overflow-hidden">
          <div
            ref={heroBackdropRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundColor: '#0B0F17', opacity: 0 }}
          />
          <div
            ref={heroFrameRef}
            className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden px-4 py-6 sm:min-h-[calc(100svh-4.5rem)] sm:px-6 sm:py-8 lg:px-8 lg:py-10"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform, opacity',
              background:
                'linear-gradient(180deg, rgba(10, 29, 66, 0.38) 0%, rgba(6, 17, 38, 0.56) 100%)',
            }}
          >
            {/* Background Wind Animation */}
            <HeroWindLayer />

          {/* Hero Grid:
              Mobile order: VAAYU -> Subtitle -> LOGO -> Countdown -> Dates -> Buttons
              Desktop: Left (VAAYU + Subtitle / Countdown + Dates + Buttons) | Right (VAAYU Seal) */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-y-5 py-2 sm:py-4 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6 lg:py-6">
            {/* 1. Title & Subtitle */}
            <div className="text-center lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
              <h1
                className="font-bold tracking-[0.12em]"
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: 'clamp(3.6rem, 9.2vw, 7.25rem)',
                  lineHeight: 0.92,
                  background:
                    'linear-gradient(180deg, var(--vaayu-gold-light) 0%, #ECC15A 38%, var(--vaayu-gold) 68%, var(--vaayu-gold-dark) 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  filter:
                    'drop-shadow(0 8px 28px rgba(0, 0, 0, 0.72)) drop-shadow(0 0 18px rgba(214, 160, 52, 0.22))',
                }}
              >
                VAAYU
              </h1>

              <p
                className="mt-2.5 text-sm font-medium uppercase tracking-[0.2em] sm:text-base"
                style={{
                  color: 'var(--vaayu-white)',
                  textShadow: '0 2px 14px rgba(11, 13, 18, 0.95)',
                }}
              >
                The 4th Annual District Rotaract Conference
              </p>
            </div>

            {/* 2. VAAYU Seal Logo (Between Subtitle & Countdown on Mobile, Right Column on Desktop) */}
            <div className="relative -my-4 flex items-center justify-center sm:-my-5 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:-my-8 lg:self-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[135%] w-[135%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(40, 94, 166, 0.46) 0%, rgba(31, 78, 140, 0.22) 44%, transparent 72%)',
                }}
              />
              <img
                src={VAAYU_CONFIG.assets.vaayuLogo}
                alt="VAAYU — The 4th Annual District Rotaract Conference Seal"
                className="vaayu-hero-seal relative h-[min(82vw,340px)] w-[min(82vw,340px)] object-contain drop-shadow-[0_18px_42px_rgba(0,0,0,0.68)] sm:h-[380px] sm:w-[380px] lg:h-[min(48vw,600px)] lg:w-[min(48vw,600px)]"
              />
            </div>

            {/* 3. Countdown -> 13th & 14th March 2027 -> Action Buttons */}
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start lg:text-left">
              {/* 2-Digit Hairline Countdown Timer */}
              <div
                aria-label="Countdown to Vaayu 2027"
                className="grid w-full max-w-lg grid-cols-4 border-y border-[var(--vaayu-ice)]/35 bg-[var(--vaayu-black)]/72 py-4 shadow-[0_12px_36px_rgba(11,13,18,0.65)] backdrop-blur-[3px]"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {[
                  {
                    label: 'DAYS',
                    value: countdownState.current.days,
                    prevValue: countdownState.prev.days,
                  },
                  {
                    label: 'HRS',
                    value: countdownState.current.hours,
                    prevValue: countdownState.prev.hours,
                  },
                  {
                    label: 'MIN',
                    value: countdownState.current.minutes,
                    prevValue: countdownState.prev.minutes,
                  },
                  {
                    label: 'SEC',
                    value: countdownState.current.seconds,
                    prevValue: countdownState.prev.seconds,
                  },
                ].map((cell, idx) => {
                  const currChars = String(cell.value).split('')
                  const prevChars = String(cell.prevValue).padStart(currChars.length, '0').split('')
                  return (
                    <div
                      key={cell.label}
                      className={`px-2 text-center ${idx > 0 ? 'border-l border-[var(--vaayu-ice)]/20' : ''}`}
                    >
                      <div
                        className="flex items-center justify-center font-semibold tracking-tight"
                        style={{
                          fontSize: 'clamp(1.6rem, 4.2vw, 2.65rem)',
                          lineHeight: 1.08,
                          color: 'var(--vaayu-gold-light)',
                        }}
                      >
                        {currChars.map((digit, dIdx) => {
                          const prevDigit = prevChars[dIdx]
                          const changed = prevDigit !== undefined && prevDigit !== digit
                          if (!changed) {
                            return (
                              <span
                                key={`${cell.label}-${dIdx}-static`}
                                className="inline-block leading-none"
                              >
                                {digit}
                              </span>
                            )
                          }
                          return (
                            <span
                              key={`${cell.label}-${dIdx}`}
                              className="relative inline-block overflow-hidden align-top leading-none"
                            >
                              <span aria-hidden="true" className="invisible inline-block leading-none">
                                {digit}
                              </span>
                              <span
                                key={`out-${cell.label}-${dIdx}-${prevDigit}-${digit}`}
                                aria-hidden="true"
                                className="vaayu-digit-out absolute inset-0 flex items-center justify-center leading-none"
                              >
                                {prevDigit}
                              </span>
                              <span
                                key={`in-${cell.label}-${dIdx}-${prevDigit}-${digit}`}
                                className="vaayu-digit-in absolute inset-0 flex items-center justify-center leading-none"
                              >
                                {digit}
                              </span>
                            </span>
                          )
                        })}
                      </div>
                      <div
                        className="mt-1.5 text-[10px] tracking-[0.24em]"
                        style={{ color: 'var(--vaayu-ice)' }}
                      >
                        {cell.label}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Event Dates Below Countdown */}
              <p
                className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] sm:text-sm"
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontVariantNumeric: 'tabular-nums',
                  color: 'var(--vaayu-gold-light)',
                }}
              >
                13th &amp; 14th March 2027
              </p>

              {/* CTA Buttons */}
              <div className="mt-6 flex w-full max-w-md flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
                <a
                  href={VAAYU_CONFIG.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-8 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors"
                  style={{
                    backgroundColor: 'var(--vaayu-gold)',
                    color: 'var(--vaayu-black)',
                  }}
                >
                  Register for Vaayu
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="#passes"
                  className="inline-flex min-h-[48px] items-center justify-center border border-[var(--vaayu-silver)]/40 bg-[var(--vaayu-black)]/45 px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--vaayu-white)] transition-colors hover:border-[var(--vaayu-gold-light)] hover:text-[var(--vaayu-gold-light)]"
                >
                  View Passes
                </a>
              </div>
            </div>
          </div>
          </div>

        </section>

        {/* ───────────────────────────────────────────────────────────────────
            ABOUT VAAYU — Framed Scroll Expand-to-Full-Bleed Editorial Band
        ─────────────────────────────────────────────────────────────────── */}
        <section
          id="what-is-vaayu"
          ref={aboutSectionRef}
          className="scroll-mt-20 relative overflow-hidden"
          style={{ backgroundColor: '#0B0F17' }}
        >
          <div
            ref={aboutFrameRef}
            className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform',
              background:
                'linear-gradient(180deg, var(--vaayu-ice) 0%, var(--vaayu-white) 50%, var(--vaayu-ice) 100%)',
              color: 'var(--vaayu-navy-deep)',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.58)',
            }}
          >
            {/* Top & Bottom Navy + Gold Wing Trim */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex h-2">
              <div className="flex-1 bg-[var(--vaayu-navy-deep)]" />
              <div className="w-28 bg-[var(--vaayu-gold)]" />
              <div className="flex-1 bg-[var(--vaayu-navy-deep)]" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-2">
              <div className="flex-1 bg-[var(--vaayu-navy-deep)]" />
              <div className="w-28 bg-[var(--vaayu-gold)]" />
              <div className="flex-1 bg-[var(--vaayu-navy-deep)]" />
            </div>

            <div className="pointer-events-none absolute left-2 top-4 hidden sm:block">
              <AviationJetContrails side="left" />
            </div>
            <div className="pointer-events-none absolute right-2 top-4 hidden sm:block">
              <AviationJetContrails side="right" />
            </div>

            <div
              ref={aboutContentRef}
              className="relative z-10 mx-auto max-w-5xl"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="text-center">
                <h2
                  className="font-bold tracking-[0.06em]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.25rem, 4.6vw, 3.6rem)',
                    lineHeight: 1.05,
                    color: 'var(--vaayu-navy-deep)',
                  }}
                >
                  ABOUT VAAYU
                </h2>
                <div className="mx-auto mt-4 flex max-w-xs items-center gap-2">
                  <span className="h-px flex-1 bg-[var(--vaayu-navy-deep)]/20" />
                  <span className="h-[2px] w-14 bg-[var(--vaayu-gold)]" />
                  <span className="h-px flex-1 bg-[var(--vaayu-navy-deep)]/20" />
                </div>
              </div>

              <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12">
                <p className="text-base leading-relaxed text-[var(--vaayu-navy-deep)]/90 sm:text-lg">
                  Vaayu, the Fourth Annual District Rotaract Conference, themed “Create Lasting Impact,” is a proud reflection of the vision and vibrancy of Rotaract District 3191. It brings together passionate young leaders from across the district, united by a shared commitment to serve, lead, and inspire meaningful change.
                </p>
                <p className="text-base leading-relaxed text-[var(--vaayu-navy-deep)]/90 sm:text-lg">
                  By fostering collaboration, innovation, and impactful service, the district bridges communities and ideas empowering members to rise beyond limitations and create impact that truly matters. Rooted in shared values and collective action, Vaayu celebrates unity as the driving force behind sustainable progress and a more hopeful future.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────
            HIGHLIGHTS OF VAAYU — Scroll-Pinned 3D Stage (Right-to-Left Card Motion)
            Header stays centered; scrolling glides cards 01 -> 06 smoothly into Passes
        ─────────────────────────────────────────────────────────────────── */}
        <section
          id="highlights"
          ref={highlightsSectionRef}
          className={`scroll-mt-16 sm:scroll-mt-[72px] relative ${
            reducedMotion ? 'py-16 sm:py-24' : 'h-[280vh] sm:h-[320vh]'
          }`}
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 29, 66, 0.38) 0%, rgba(6, 17, 38, 0.56) 100%)',
          }}
        >
          <div
            className={
              reducedMotion
                ? 'relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'
                : 'sticky top-16 flex h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden px-4 py-4 sm:top-[72px] sm:h-[calc(100svh-4.5rem)] sm:px-6 sm:py-6 lg:px-8'
            }
          >
            {/* Matching Hero Wind Backdrop */}
            <HeroWindLayer />

            <div
              ref={highlightsFrameRef}
              className="relative z-10 mx-auto w-full max-w-7xl"
              style={{ transformOrigin: 'center center', willChange: 'transform, opacity' }}
            >
              {/* Centered Section Header (Fixed while cards glide) */}
              <div className="text-center">
                <h2
                  className="font-bold tracking-[0.06em] text-[var(--vaayu-white)]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2rem, 4.2vw, 3.2rem)',
                  }}
                >
                  HIGHLIGHTS OF VAAYU
                </h2>
              </div>

              {/* Masked Outer Frame (keeps inner preserve-3d intact) */}
              <div
                className="mx-auto mt-6 w-full max-w-6xl sm:mt-8"
                style={{
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
                }}
              >
                {/* 3D Perspective Card Stage */}
                <div
                  onPointerDown={handleHighlightPointerDown}
                  onPointerUp={handleHighlightPointerUp}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') handleAdvanceHighlight()
                    if (e.key === 'ArrowLeft') handlePrevHighlight()
                  }}
                  tabIndex={0}
                  aria-roledescription="carousel"
                  aria-label="Highlights of Vaayu cards"
                  className="relative h-[325px] w-full select-none focus:outline-none sm:h-[385px] lg:h-[420px]"
                  style={{
                    perspective: '1200px',
                    transformStyle: 'preserve-3d',
                    touchAction: 'pan-y',
                  }}
                >
                {HIGHLIGHTS.map((item, idx) => {
                  const offset = idx - highlightIndex
                  const absOffset = Math.abs(offset)
                  const isCenter = offset === 0
                  const isAdjacent = absOffset === 1
                  const isLastCard = idx === HIGHLIGHTS.length - 1

                  let initialTransform = 'translate3d(-50%, -50%, 0px) rotateY(0deg) scale3d(1, 1, 1)'
                  let initialOpacity = 1
                  let initialZ = 40

                  if (offset === -1) {
                    initialTransform =
                      'translate3d(calc(-50% - 375px), -50%, -145px) rotateY(36deg) scale3d(0.84, 0.84, 1)'
                    initialOpacity = 0.86
                    initialZ = 30
                  } else if (offset === 1) {
                    initialTransform =
                      'translate3d(calc(-50% + 375px), -50%, -145px) rotateY(-36deg) scale3d(0.84, 0.84, 1)'
                    initialOpacity = 0.86
                    initialZ = 30
                  } else if (absOffset > 1) {
                    const sign = offset < 0 ? -1 : 1
                    initialTransform = `translate3d(calc(-50% + ${sign * 680}px), -50%, -290px) rotateY(${-sign * 52}deg) scale3d(0.68, 0.68, 1)`
                    initialOpacity = 0
                    initialZ = 20
                  }

                  const cardThemes = [
                    {
                      bg: 'linear-gradient(155deg, #0A1D42 0%, #1F4E8C 100%)',
                      titleColor: 'var(--vaayu-white)',
                      borderColor: isCenter ? 'var(--vaayu-gold)' : 'rgba(200,216,234,0.28)',
                      strokeColor: '#F3D58D',
                    },
                    {
                      bg: 'linear-gradient(155deg, #2B3038 0%, #111316 100%)',
                      titleColor: 'var(--vaayu-white)',
                      borderColor: isCenter ? 'var(--vaayu-ice)' : 'rgba(169,176,184,0.26)',
                      strokeColor: '#C8D8EA',
                    },
                    {
                      bg: 'linear-gradient(155deg, #E2B454 0%, #B77E24 58%, #8E5E18 100%)',
                      titleColor: '#0A1D42',
                      borderColor: isCenter ? '#F3D58D' : 'rgba(243,213,141,0.35)',
                      strokeColor: '#0A1D42',
                    },
                    {
                      bg: 'linear-gradient(155deg, #F5F8FC 0%, #C8D8EA 100%)',
                      titleColor: '#0A1D42',
                      borderColor: isCenter ? '#1F4E8C' : 'rgba(200,216,234,0.45)',
                      strokeColor: '#0A1D42',
                    },
                    {
                      bg: 'linear-gradient(155deg, #1F4E8C 0%, #0A1D42 100%)',
                      titleColor: 'var(--vaayu-white)',
                      borderColor: isCenter ? 'var(--vaayu-gold)' : 'rgba(200,216,234,0.28)',
                      strokeColor: '#F3D58D',
                    },
                    {
                      bg: 'linear-gradient(155deg, #181B22 0%, #3A2A12 65%, #111316 100%)',
                      titleColor: 'var(--vaayu-gold-light)',
                      borderColor: isCenter ? 'var(--vaayu-gold)' : 'rgba(214,160,52,0.35)',
                      strokeColor: '#D6A034',
                    },
                  ]

                  const theme = cardThemes[idx % cardThemes.length]

                  return (
                    <button
                      key={item.index}
                      ref={(el) => {
                        highlightCardRefs.current[idx] = el
                      }}
                      type="button"
                      tabIndex={isCenter || isAdjacent ? 0 : -1}
                      onClick={() => {
                        if (idx === highlightIndex) {
                          handleAdvanceHighlight()
                        } else {
                          scrollToHighlight(idx)
                        }
                      }}
                      onPointerMove={idx === highlightIndex ? handleSpecularMove : undefined}
                      aria-label={
                        isCenter
                          ? isLastCard
                            ? `${item.name} — tap to proceed to Registration`
                            : `${item.name} — scroll or tap for next highlight`
                          : `Focus ${item.name}`
                      }
                      className="vaayu-specular-host absolute left-1/2 top-1/2 flex h-[295px] w-[220px] cursor-pointer flex-col items-center justify-center gap-6 border p-6 text-center sm:h-[355px] sm:w-[270px] sm:gap-8 sm:p-7 lg:h-[390px] lg:w-[295px] lg:p-8"
                      style={{
                        zIndex: initialZ,
                        opacity: reducedMotion ? initialOpacity : undefined,
                        transform: reducedMotion ? initialTransform : undefined,
                        willChange: 'transform, opacity',
                        background: theme.bg,
                        borderColor: theme.borderColor,
                        boxShadow: isCenter
                          ? '0 32px 72px rgba(0, 0, 0, 0.68)'
                          : '0 18px 40px rgba(0, 0, 0, 0.45)',
                        transition: reducedMotion
                          ? 'transform 450ms ease, opacity 350ms ease, border-color 300ms ease'
                          : 'border-color 280ms ease, box-shadow 280ms ease',
                      }}
                    >
                      <div className="vaayu-specular-layer" />

                      {/* Centered Highlight Name */}
                      <h3
                        className="relative z-10 font-bold tracking-[0.02em]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(1.45rem, 2.7vw, 1.95rem)',
                          lineHeight: 1.1,
                          color: theme.titleColor,
                        }}
                      >
                        {item.name}
                      </h3>

                      {/* Centered Small Emblem */}
                      <div className="relative z-10 flex items-center justify-center">
                        <HighlightGlyph index={item.index} strokeColor={theme.strokeColor} />
                      </div>
                    </button>
                  )
                })}

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────
            PASSES & REGISTRATION — Chronological Phased Release Showcase
            Framed Scroll Transition + Hero Aviation Blue Backdrop
        ─────────────────────────────────────────────────────────────────── */}
        <section
          id="passes"
          ref={passesRef}
          className="scroll-mt-20 relative overflow-hidden"
        >
          <div
            ref={passesBackdropRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ backgroundColor: '#0B0F17', opacity: 0 }}
          />
          <div
            ref={passesFrameRef}
            className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
            style={{
              transformOrigin: 'center center',
              willChange: 'transform',
              background:
                'linear-gradient(180deg, rgba(10, 29, 66, 0.38) 0%, rgba(6, 17, 38, 0.56) 100%)',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.58)',
            }}
          >
            {/* Matching Hero Wind Backdrop */}
            <HeroWindLayer />

            <div
              ref={passesContentRef}
              className="relative z-10 mx-auto max-w-7xl"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="text-center">
                <h2
                  className="font-bold tracking-[0.06em] text-[var(--vaayu-white)]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: 'clamp(2.1rem, 4.4vw, 3.4rem)',
                  }}
                >
                  SLAB RELEASES &amp; REGISTRATION
                </h2>
              </div>

              {/* Chronological 4-Slab Release Track */}
              <div className="mt-12 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_1fr_1.6fr_1fr] lg:gap-4">
                {/* 1. Early Pass — Rs 444 (Sold Out) */}
                <div className="flex flex-row items-center justify-between gap-4 border border-[var(--vaayu-graphite)] bg-[var(--vaayu-black)]/65 p-5 opacity-75 lg:flex-col lg:items-start lg:justify-between">
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-[0.22em]"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: 'var(--vaayu-slate)',
                      }}
                    >
                      SLAB 01 · CLOSED
                    </span>
                    <h3
                      className="mt-1.5 text-2xl font-bold text-[var(--vaayu-silver)] line-through decoration-[var(--vaayu-slate)]"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      Early Pass
                    </h3>
                    <div
                      className="mt-2 text-2xl font-bold tracking-tight text-[var(--vaayu-silver)] line-through decoration-[var(--vaayu-slate)]"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      ₹444/-
                    </div>
                  </div>
                  <span
                    className="shrink-0 border border-[var(--vaayu-graphite)] bg-[var(--vaayu-graphite)]/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--vaayu-silver)]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Sold Out
                  </span>
                </div>

                {/* 2. Royal Pass — Rs 474 (Sold Out) */}
                <div className="flex flex-row items-center justify-between gap-4 border border-[var(--vaayu-graphite)] bg-[var(--vaayu-black)]/65 p-5 opacity-75 lg:flex-col lg:items-start lg:justify-between">
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-[0.22em]"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: 'var(--vaayu-slate)',
                      }}
                    >
                      SLAB 02 · CLOSED
                    </span>
                    <h3
                      className="mt-1.5 text-2xl font-bold text-[var(--vaayu-silver)] line-through decoration-[var(--vaayu-slate)]"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      Royal Pass
                    </h3>
                    <div
                      className="mt-2 text-2xl font-bold tracking-tight text-[var(--vaayu-silver)] line-through decoration-[var(--vaayu-slate)]"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      ₹474/-
                    </div>
                  </div>
                  <span
                    className="shrink-0 border border-[var(--vaayu-graphite)] bg-[var(--vaayu-graphite)]/45 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--vaayu-silver)]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Sold Out
                  </span>
                </div>

                {/* 3. Slab 1 — Rs 555 (HIGHLIGHTED ACTIVE SLAB) */}
                <div
                  onPointerMove={handleSpecularMove}
                  className="vaayu-specular-host vaayu-deal-sheen relative overflow-hidden border-2 p-6 sm:p-8 lg:-my-3"
                  style={{
                    borderColor: 'var(--vaayu-gold)',
                    background:
                      'linear-gradient(135deg, var(--vaayu-navy-deep) 0%, var(--vaayu-black) 58%, #221A0E 100%)',
                    boxShadow: '0 28px 70px rgba(0, 0, 0, 0.65)',
                  }}
                >
                  <div className="vaayu-specular-layer" />

                  <div className="relative z-10 flex h-full flex-col justify-between space-y-4 text-center sm:text-left">
                    <div>
                      <div className="inline-flex items-center gap-2 bg-[var(--vaayu-gold)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--vaayu-black)]">
                        <span>LIVE NOW · ACTIVE SLAB</span>
                      </div>

                      <h3
                        className="mt-4 font-bold tracking-[0.04em] text-[var(--vaayu-white)]"
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: 'clamp(2.1rem, 4vw, 2.85rem)',
                          fontVariantNumeric: 'lining-nums',
                          fontFeatureSettings: '"lnum" 1',
                          lineHeight: 1.02,
                        }}
                      >
                        Slab 1
                      </h3>
                      <div
                        className="mt-1.5 font-bold tracking-tight"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          fontVariantNumeric: 'tabular-nums',
                          fontSize: 'clamp(2.5rem, 5vw, 3.65rem)',
                          lineHeight: 1,
                          background:
                            'linear-gradient(135deg, var(--vaayu-frost) 0%, var(--vaayu-gold-light) 45%, var(--vaayu-gold) 100%)',
                          WebkitBackgroundClip: 'text',
                          backgroundClip: 'text',
                          color: 'transparent',
                        }}
                      >
                        ₹555/-
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[var(--vaayu-ice)] sm:text-sm">
                        Delegate pass for 13th &amp; 14th March 2027 — limited Slab 1 release.
                      </p>
                    </div>

                    <div className="pt-1">
                      <a
                        href={VAAYU_CONFIG.registrationFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors sm:w-auto"
                        style={{
                          backgroundColor: 'var(--vaayu-gold)',
                          color: 'var(--vaayu-black)',
                        }}
                      >
                        Register for Vaayu
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* 4. Slab 2 — Opening Soon */}
                <div className="flex flex-row items-center justify-between gap-4 border border-[var(--vaayu-graphite)] bg-[var(--vaayu-black)]/65 p-5 lg:flex-col lg:items-start lg:justify-between">
                  <div>
                    <span
                      className="text-[10px] uppercase tracking-[0.22em]"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        color: 'var(--vaayu-gold)',
                      }}
                    >
                      NEXT RELEASE
                    </span>
                    <h3
                      className="mt-1.5 text-2xl font-bold text-[var(--vaayu-frost)]"
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontVariantNumeric: 'lining-nums',
                        fontFeatureSettings: '"lnum" 1',
                      }}
                    >
                      Slab 2
                    </h3>
                    <div
                      className="mt-2 text-2xl font-bold tracking-widest text-[var(--vaayu-gold-light)]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    >
                      ***
                    </div>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 border border-[var(--vaayu-gold)]/45 bg-[var(--vaayu-gold)]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--vaayu-gold-light)]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    <Lock size={11} />
                    Opening Soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────
            TEAM VAAYU & FOR MORE DETAILS — Tarang-Style Clean Strip (No Logo)
        ─────────────────────────────────────────────────────────────────── */}
        <section
          id="team-vaayu"
          className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
          style={{
            background:
              'linear-gradient(180deg, var(--vaayu-white) 0%, var(--vaayu-ice) 100%)',
            color: 'var(--vaayu-navy-deep)',
          }}
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <Reveal>
              <div className="flex flex-col gap-2 border-b border-[var(--vaayu-navy-deep)]/15 pb-6 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
                <div>
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.26em]"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: 'var(--vaayu-navy-mid)',
                    }}
                  >
                    For More Details Contact
                  </p>
                  <h2
                    className="mt-1.5 font-bold tracking-[0.06em]"
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)',
                      color: 'var(--vaayu-navy-deep)',
                    }}
                  >
                    Team Vaayu · R.Y. 2026–27
                  </h2>
                </div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: 'var(--vaayu-navy-mid)',
                  }}
                >
                  Rotaract District 3191
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {TEAM_CONTACTS.map((person) => (
                  <div
                    key={person.name}
                    className="flex flex-col justify-between gap-4 border border-[var(--vaayu-navy-deep)]/15 bg-white/75 p-4 transition-colors hover:border-[var(--vaayu-navy-mid)]/45"
                  >
                    <div>
                      <p
                        className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          color: 'var(--vaayu-gold-dark)',
                        }}
                      >
                        {person.role}
                      </p>
                      <h3 className="mt-1.5 text-sm font-bold leading-snug text-[var(--vaayu-navy-deep)]">
                        {person.name}
                      </h3>
                    </div>

                    {person.phoneHref ? (
                      <div className="flex items-center gap-2 pt-1">
                        <a
                          href={person.phoneHref}
                          className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 border border-[var(--vaayu-navy-deep)]/20 bg-white px-2.5 py-2 text-xs font-semibold text-[var(--vaayu-navy-deep)] transition-colors hover:bg-[var(--vaayu-navy-deep)] hover:text-white"
                          style={{
                            fontFamily: "'JetBrains Mono', monospace",
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          <Phone size={12} style={{ color: 'var(--vaayu-gold-dark)' }} />
                          <span className="truncate">{person.phoneDisplay}</span>
                        </a>
                        <a
                          href={`https://wa.me/${person.waRaw}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-[var(--vaayu-navy-deep)]/20 bg-[var(--vaayu-navy-deep)]/5 text-[var(--vaayu-navy-deep)] transition-colors hover:border-[var(--vaayu-navy-deep)] hover:bg-[var(--vaayu-navy-deep)] hover:text-white"
                          title={`WhatsApp ${person.name}`}
                          aria-label={`WhatsApp ${person.name}`}
                        >
                          <MessageCircle size={15} />
                        </a>
                      </div>
                    ) : (
                      <p
                        className="pt-1 text-xs font-semibold uppercase tracking-[0.16em]"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          color: 'var(--vaayu-navy-mid)',
                        }}
                      >
                        District Leadership
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ───────────────────────────────────────────────────────────────────
            FOOTER — Matte Black (No Join Team Vaayu, No Repeated Logo Stack)
        ─────────────────────────────────────────────────────────────────── */}
        <footer
          className="border-t border-[var(--vaayu-graphite)] px-4 py-12 sm:px-6 lg:px-8"
          style={{
            backgroundColor: 'var(--vaayu-black)',
            color: 'var(--vaayu-white)',
          }}
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 border-b border-[var(--vaayu-graphite)] pb-10 md:grid-cols-12">
              <div className="space-y-3 md:col-span-5">
                <p
                  className="text-xl font-bold tracking-[0.12em]"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    color: 'var(--vaayu-gold-light)',
                  }}
                >
                  VAAYU — 4TH ANNUAL DISTRICT ROTARACT CONFERENCE
                </p>
                <p
                  className="text-xs uppercase tracking-[0.2em]"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontVariantNumeric: 'tabular-nums',
                    color: 'var(--vaayu-silver)',
                  }}
                >
                  13th &amp; 14th March 2027 · Create Lasting Impact
                </p>
                <p className="text-xs text-[var(--vaayu-slate)]">
                  Rotaract District 3191 · Rotary District 3191
                </p>
              </div>

              <div className="md:col-span-4">
                <p
                  className="text-[10px] uppercase tracking-[0.26em]"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: 'var(--vaayu-gold)',
                  }}
                >
                  Navigation
                </p>
                <ul className="mt-4 space-y-2">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="inline-block py-1 text-sm text-[var(--vaayu-ice)] transition-colors hover:text-[var(--vaayu-gold-light)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3 md:col-span-3">
                <a
                  href={VAAYU_CONFIG.registrationFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em]"
                  style={{
                    backgroundColor: 'var(--vaayu-gold)',
                    color: 'var(--vaayu-black)',
                  }}
                >
                  Register for Vaayu
                  <ArrowUpRight size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[var(--vaayu-graphite)] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--vaayu-ice)] transition-colors hover:border-[var(--vaayu-silver)] hover:text-white"
                >
                  <ArrowUp size={14} />
                  Back to Top
                </button>
              </div>
            </div>

            <div
              className="flex flex-col justify-between gap-2 pt-6 text-[11px] uppercase tracking-[0.2em] text-[var(--vaayu-slate)] sm:flex-row"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span>Rotaract District 3191 | R.Y. 2026–27</span>
              <span>VAAYU</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
