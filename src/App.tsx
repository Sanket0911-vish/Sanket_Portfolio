// ------------------------------------------------------------------
// APP
// Root composition: ambient background + cinematic chrome, then all
// page sections. `started` is flipped once the loader wraps up so the
// Hero can begin its intro on cue.
//   · Background          — fixed ambient depth layers (orbs, grid, grain)
//   · Spotlight           — mouse-following ambient light
//   · ScrollProgress      — thin glow bar showing reading progress
//   · ChapterNav          — fixed storytelling chapter indicator
//   · Cursor              — custom blend-mode cursor w/ hover labels
//   · Loader              — cinematic counter + curtain reveal
//   · useSmoothScroll     — Lenis (Apple-style inertia scrolling)
// ------------------------------------------------------------------
import { useState } from 'react'
import useSmoothScroll from './hooks/useSmoothScroll'
import Background from './components/ui/Background'
import Spotlight from './components/ui/Spotlight'
import ScrollProgress from './components/ui/ScrollProgress'
import ChapterNav from './components/ui/ChapterNav'
import Cursor from './components/ui/Cursor'
import Loader from './components/ui/Loader'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Journey from './components/sections/Journey'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'

export default function App() {
  const [started, setStarted] = useState(false)

  // Apple-style inertia scrolling (no-op under reduced motion).
  useSmoothScroll()

  return (
    <div className="relative min-h-screen text-fog">
      {/* Ambient + cinematic chrome */}
      <Background />
      <Spotlight />
      <ScrollProgress />
      <ChapterNav />
      <Cursor />

      <Loader onComplete={() => setStarted(true)} />
      <Navbar />

      <main>
        <Hero started={started} />
        <About />
        <Skills />
        <Journey />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}