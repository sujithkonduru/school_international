import { ArrowDown, ArrowRight, ArrowUpRight, Globe2 } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { AboutSection } from '../components/sections/AboutSection'
import { SchoolDivisions } from '../components/sections/SchoolDivisions'
import { AcademicExcellence } from '../components/sections/AcademicExcellence'
import { StudentLife } from '../components/sections/StudentLife'
import { CampusFacilities } from '../components/sections/CampusFacilities'
import { Admissions } from '../components/sections/Admissions'
import { NewsEvents } from '../components/sections/NewsEvents'
import { Contact } from '../components/sections/Contact'

const heroPhoto = 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2400&q=88'

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="hero-section" id="top" style={{ backgroundImage: `url("${heroPhoto}")` }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-eyebrow"><span /> A school for a world of possibility</span>
          <h1>Inspiring minds.<br /><em>Shaping futures.</em></h1>
          <p>Where bright curiosity meets a bigger view of the world—and every student finds the confidence to make their mark.</p>
          <div className="hero-actions">
            <a className="button button--gold" href="/admissions">Explore admissions <ArrowUpRight size={16} /></a>
            <a className="button button--outline-light" href="/about">Discover our school <ArrowRight size={16} /></a>
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <span>Learning with purpose since 1998</span>
        <a href="/about" aria-label="Go to about page"><span>Discover more</span><ArrowDown size={15} /></a>
        <span className="hero-location"><Globe2 size={14} /> School Campus</span>
      </div>
      <div className="hero-index"><span>01</span><i /> 04</div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SchoolDivisions />
      <AcademicExcellence />
      <StudentLife />
      <CampusFacilities />
      <Admissions />
      <NewsEvents />
      <Contact />
    </>
  )
}
