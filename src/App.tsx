import { MotionConfig } from 'motion/react'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Navbar } from './components/navigation/Navbar'
import { About } from './components/sections/About'
import { Achievements } from './components/sections/Achievements'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { navItems } from './data/portfolio'
import type { SectionId } from './data/portfolio'
import { useActiveSection } from './hooks/useActiveSection'

const sectionIds: SectionId[] = ['home', 'about', 'experience', 'skills', 'projects', 'achievements', 'education', 'contact']
const navIds = new Set<string>(navItems.map((n) => n.id))

export default function App() {
  const observed = useActiveSection(sectionIds)
  // Achievements / Education sit under "Projects" in the nav, so keep that highlighted.
  const active = (navIds.has(observed) ? observed : 'projects') as SectionId

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar active={active} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
