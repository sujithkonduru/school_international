import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Star } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { AboutSection } from '../components/sections/AboutSection'
import { SchoolDivisions } from '../components/sections/SchoolDivisions'
import { AcademicExcellence } from '../components/sections/AcademicExcellence'
import { StudentLife } from '../components/sections/StudentLife'
import { CampusFacilities } from '../components/sections/CampusFacilities'
import { Admissions } from '../components/sections/Admissions'
import { NewsEvents } from '../components/sections/NewsEvents'
import { Contact } from '../components/sections/Contact'
import { Badge } from '../components/ui/Badge'
import { StatCounter } from '../components/ui/StatCounter'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import images, { getResponsiveImage } from '../data/images'

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 6 + 6,
}))

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  return (
    <section 
      className="hero-section" 
      id="top" 
      style={{ 
        position: 'relative', 
        minHeight: 'clamp(500px, 100vh, 700px)', 
        display: 'flex', 
        alignItems: 'center', 
        overflow: 'hidden'
      }}
    >
      {/* Ken Burns zoom background */}
      <div className="hero-ken-burns"
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundImage: `url('${images.home.hero.fallback}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundColor: '#0d1f28',
          zIndex: 0
        }}
      />

      {/* Floating particles */}
      {!reduceMotion && PARTICLES.map(p => (
        <motion.div
          key={p.id}
          aria-hidden="true"
          animate={{ y: [0, -30, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: 'rgba(201,171,114,0.7)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Cinematic gradient overlay */}
      <div 
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'linear-gradient(135deg, rgba(13,31,40,0.78) 0%, rgba(13,31,40,0.52) 50%, rgba(13,31,40,0.28) 100%)',
          zIndex: 1
        }} 
      />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.25) 100%)',
          zIndex: 1.5
        }}
      />

      {/* Premium Content */}
      <div 
        style={{ 
          position: 'relative', 
          zIndex: 2, 
          maxWidth: '1000px', 
          margin: '0 auto', 
          padding: 'clamp(2rem, 5vw, 4rem)', 
          textAlign: 'center', 
          color: 'white', 
          width: '100%' 
        }}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ marginBottom: '1.5rem' }}>
            <Badge variant="gold" size="md">🎓 Excellence in Education</Badge>
          </div>
          <h1 
            style={{ 
              fontSize: 'clamp(2.2rem, 7vw, 4.5rem)', 
              fontWeight: '800', 
              marginBottom: '1.25rem', 
              lineHeight: 1.15, 
              color: 'white',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
              letterSpacing: '-0.02em'
            }}
          >
            Inspiring minds.<br />
            <span className="shimmer-gold">Shaping futures.</span>
          </h1>
          <p 
            style={{ 
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', 
              marginBottom: '2.5rem', 
              lineHeight: 1.7, 
              maxWidth: '700px', 
              margin: '0 auto 2.5rem', 
              opacity: 0.98,
              fontWeight: '400',
              letterSpacing: '0.3px'
            }}
          >
            Where bright curiosity meets a bigger view of the world—and every student finds the confidence to make their mark.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a
              href="/admissions"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.95rem 2rem',
                backgroundColor: '#fbbf24',
                color: '#0d1f28',
                textDecoration: 'none',
                borderRadius: '0.5rem',
                fontWeight: '700',
                fontSize: '1rem',
                boxShadow: '0 15px 35px rgba(251, 191, 36, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)',
                cursor: 'pointer'
              }}
            >
              Explore admissions <ArrowUpRight size={18} strokeWidth={2.5} />
            </motion.a>
            <motion.a
              href="/about"
              whileHover={{ scale: 1.06, y: -4, backgroundColor: 'rgba(255,255,255,0.18)' }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.95rem 2rem',
                backgroundColor: 'rgba(255,255,255,0.12)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '0.5rem',
                fontWeight: '700',
                fontSize: '1rem',
                border: '2px solid rgba(255, 255, 255, 0.4)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                cursor: 'pointer'
              }}
            >
              Discover our school <ArrowRight size={18} strokeWidth={2.5} />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          textAlign: 'center',
          color: 'white'
        }}
      >
        <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', opacity: 0.8 }}>Scroll to explore</p>
        <ArrowDown size={24} style={{ margin: '0 auto', opacity: 0.8 }} />
      </motion.div>
    </section>
  )
}

// NEW: Statistics Section with Animated Counters & Images
function StatsSection() {
  return (
    <section style={{ padding: '4rem 2rem', backgroundColor: '#f9fafb' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
          viewport={{ once: true }}
        >
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 'bold', color: '#0d1f28', marginBottom: '1rem' }}>
            Why Choose Horizon?
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Our students achieve extraordinary things. Here's why families trust us.
          </p>
        </motion.div>

        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {/* Card 1 - College Acceptance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="grid-item"
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            <img
              src={getResponsiveImage(images.home.stats.collegeAcceptance, 400, 85)}
              alt="College Acceptance"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              loading="lazy"
            />
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.5rem' }}>
                <AnimatedCounter target={100} suffix="%" duration={2000} />
              </div>
              <p style={{ color: '#6b7280', fontSize: '1rem', fontWeight: '500' }}>College Acceptance Rate</p>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginTop: '0.5rem' }}>Every graduate gets accepted</p>
            </div>
          </motion.div>

          {/* Card 2 - Arts Participation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="grid-item"
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            <img
              src={getResponsiveImage(images.home.stats.artsParticipation, 400, 85)}
              alt="Arts Participation"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              loading="lazy"
            />
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.5rem' }}>
                <AnimatedCounter target={70} suffix="%" duration={2000} delay={200} />
              </div>
              <p style={{ color: '#6b7280', fontSize: '1rem', fontWeight: '500' }}>Students in Arts Programs</p>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginTop: '0.5rem' }}>Creative expression encouraged</p>
            </div>
          </motion.div>

          {/* Card 3 - Sports Participation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="grid-item"
            style={{
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              overflow: 'hidden',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease'
            }}
          >
            <img
              src={getResponsiveImage(images.home.stats.sportsParticipation, 400, 85)}
              alt="Sports Participation"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              loading="lazy"
            />
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#fbbf24', marginBottom: '0.5rem' }}>
                <AnimatedCounter target={70} suffix="%" duration={2000} delay={400} />
              </div>
              <p style={{ color: '#6b7280', fontSize: '1rem', fontWeight: '500' }}>Students in Sports</p>
              <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginTop: '0.5rem' }}>Competitive excellence</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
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
