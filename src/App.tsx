import { MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { BackToTop } from './components/BackToTop'
import { Beyond } from './components/Beyond'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Interests } from './components/Interests'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'

export default function App() {
  return (
    // "user": transform animations are disabled when the visitor prefers reduced motion.
    <MotionConfig reducedMotion="user">
      <Intro />
      <a
        href="#about"
        className="sr-only z-[110] rounded-md bg-amber px-4 py-2 font-medium text-navy focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Interests />
        <Projects />
        <Skills />
        <Education />
        <Beyond />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
