import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Preloader from './components/Preloader.jsx'
import SiteLayout from './components/SiteLayout.jsx'
import Home from './pages/Home.jsx'
import { CUSTOM_LINKS } from './data/links.js'
import './App.css'

const BrandCenter = lazy(() => import('./pages/BrandCenter.jsx'))
const Publications = lazy(() => import('./pages/Publications.jsx'))
const PublicationViewer = lazy(() => import('./pages/PublicationViewer.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Team = lazy(() => import('./pages/Team.jsx'))
const Logos = lazy(() => import('./pages/Logos.jsx'))
const Calendar = lazy(() => import('./pages/Calendar.jsx'))
const Events = lazy(() => import('./pages/Events.jsx'))
const EventDetails = lazy(() => import('./pages/EventDetails.jsx'))
const Zones = lazy(() => import('./pages/Zones.jsx'))
const AboutRotaract = lazy(() => import('./pages/AboutRotaract.jsx'))
const AboutRotaract3191 = lazy(() => import('./pages/AboutRotaract3191.jsx'))
const RohSeRooBaroo = lazy(() => import('./pages/RohSeRooBaroo.jsx'))
const Documents = lazy(() => import('./pages/Documents.jsx'))
const Profiles = lazy(() => import('./pages/Profiles.jsx'))
const ProfileDetails = lazy(() => import('./pages/ProfileDetails.jsx'))
const ResourceHub = lazy(() => import('./pages/ResourceHub.jsx'))
const DlaChairNominations = lazy(() => import('./pages/DlaChairNominations.jsx'))
const NaadaHabbaChairNominations = lazy(() => import('./pages/NaadaHabbaChairNominations.jsx'))
const TarangChairNominations = lazy(() => import('./pages/TarangChairNominations.jsx'))
const TarangCommitteeSignup = lazy(() => import('./pages/TarangCommitteeSignup.jsx'))
const TarangEventSignup = lazy(() => import('./pages/TarangEventSignup.jsx'))
const TarangOrganizationRegistrations = lazy(() => import('./pages/TarangOrganizationRegistrations.jsx'))
const SportsMeetChairNominations = lazy(() => import('./pages/SportsMeetChairNominations.jsx'))
const RotaCampChairNominations = lazy(() => import('./pages/RotaCampChairNominations.jsx'))
const AvenueDirectorsData = lazy(() => import('./pages/AvenueDirectorsData.jsx'))
const ConferenceCoreTeam = lazy(() => import('./pages/ConferenceCoreTeam.jsx'))
const WheelsOfHope = lazy(() => import('./pages/WheelsOfHope.jsx'))
const Tarang = lazy(() => import('./pages/Tarang.jsx'))
const Vaayu = lazy(() => import('./pages/Vaayu.jsx'))
const VaayuCommitteeSignup = lazy(() => import('./pages/VaayuCommitteeSignup.jsx'))
const TopGunRecognition = lazy(() => import('./pages/TopGunRecognition.jsx'))

function App() {
  const [isHomeLanding] = useState(() => window.location.pathname === '/')
  const [preloaderDone, setPreloaderDone] = useState(false)
  const showPreloader = isHomeLanding && !preloaderDone

  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const redirectTarget = CUSTOM_LINKS[slug]

  useLayoutEffect(() => {
    if (redirectTarget) {
      window.location.replace(redirectTarget)
    }
  }, [redirectTarget])

  if (redirectTarget) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
        <img
          src="/assets/brand-centre/2026-27/Rotaract 3191 CLA - Cranberry.png"
          alt="Rotaract District 3191"
          className="h-16 w-auto animate-pulse"
        />
      </div>
    )
  }

  return (
    <>
      {showPreloader && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}
      <div style={{ opacity: showPreloader ? 0 : 1, transition: 'opacity 0.6s ease' }}>
        <Suspense fallback={null}>
          <Routes>
            {/* Full-bleed takeover pages — deliberately outside SiteLayout so they
                aren't padded/rounded into a card and get their own themed nav
                instead of the site's default Navbar/Footer. */}
            <Route path="roh-se-roobaroo" element={<RohSeRooBaroo />} />
            <Route path="tarang" element={<Tarang />} />
            <Route path="vaayu" element={<Vaayu />} />

            <Route element={<SiteLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<AboutRotaract />} />
              <Route path="about-3191" element={<AboutRotaract3191 />} />
              <Route path="publications" element={<Publications />} />
              <Route path="publications/:groupId/:pubSlug" element={<PublicationViewer />} />
              <Route path="resources" element={<BrandCenter />} />
              <Route path="resources/logos" element={<Logos />} />
              <Route path="resources/documents" element={<Documents />} />
              <Route path="resources/profiles" element={<Profiles />} />
              <Route path="resources/profiles/:slug" element={<ProfileDetails />} />
              <Route path="team" element={<Team />} />
              <Route path="calendar" element={<Calendar />} />
              <Route path="events" element={<Events />} />
              <Route path="events/:slug" element={<EventDetails />} />
              <Route path="zones" element={<Zones />} />
              <Route path="resource-hub" element={<ResourceHub />} />
              <Route path="DLA-Chair-Nominations" element={<DlaChairNominations />} />
              <Route path="Naada-Habba-Chair-Nominations" element={<NaadaHabbaChairNominations />} />
              <Route path="Tarang-Chair-Nominations" element={<TarangChairNominations />} />
              <Route path="Tarang-Committee-Signup" element={<TarangCommitteeSignup />} />
              <Route path="Tarang-Event-SignUp-Form" element={<TarangEventSignup />} />
              <Route path="Tarang-Organization-Registrations" element={<TarangOrganizationRegistrations />} />
              <Route path="Sports-Meet-Chair-Nominations" element={<SportsMeetChairNominations />} />
              <Route path="RotaCamp-Chair-Nominations" element={<RotaCampChairNominations />} />
              <Route path="avenue-directors-data" element={<AvenueDirectorsData />} />
              <Route path="conference-core-team" element={<ConferenceCoreTeam />} />
              <Route path="vaayu-committee-signup" element={<VaayuCommitteeSignup />} />
              <Route path="wheels-of-hope" element={<WheelsOfHope />} />
              <Route path="top-gun-rotaractors-recognition" element={<TopGunRecognition />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </div>
    </>
  )
}

export default App
