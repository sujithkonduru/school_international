import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2.5 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 6 + 6,
}))

export function HeroHeader({
  title,
  subtitle,
  description,
  backgroundImage,
  primaryCTA,
  primaryCTALink,
  secondaryCTA,
  secondaryCTALink,
  overlayOpacity = 0.55,
  minHeight = '580px'
}) {
  const reduceMotion = useReducedMotion()

  return (
    <section
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0d1f28',
      }}
    >
      {/* Ken Burns background */}
      {backgroundImage && (
        <div
          className="hero-ken-burns"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0,
          }}
        />
      )}

      {/* Floating particles */}
      {!reduceMotion && PARTICLES.map(p => (
        <motion.div
          key={p.id}
          aria-hidden="true"
          animate={{ y: [0, -28, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: 'rgba(201,171,114,0.75)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Cinematic gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(135deg,
            rgba(13,31,40,${overlayOpacity + 0.25}) 0%,
            rgba(13,31,40,${overlayOpacity}) 50%,
            rgba(13,31,40,${overlayOpacity - 0.1}) 100%)`,
          zIndex: 1,
        }}
      />

      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.28) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          color: 'white',
          maxWidth: '900px',
          padding: 'clamp(2rem, 5vw, 4rem)',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {subtitle && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            style={{
              fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)',
              fontWeight: '600',
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#c9ab72',
            }}
          >
            {subtitle}
          </motion.div>
        )}

        {title && (
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            style={{
              fontSize: 'clamp(2.4rem, 7vw, 4.8rem)',
              fontWeight: '800',
              marginBottom: '1.25rem',
              lineHeight: 1.1,
              color: 'white',
              textShadow: '0 2px 12px rgba(0,0,0,0.35)',
              letterSpacing: '-0.02em',
            }}
          >
            {title}
          </motion.h1>
        )}

        {description && (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              lineHeight: 1.75,
              maxWidth: '680px',
              margin: '0 auto 2.5rem',
              color: 'rgba(255,255,255,0.92)',
              fontWeight: '400',
              letterSpacing: '0.2px',
            }}
          >
            {description}
          </motion.p>
        )}

        {(primaryCTA || secondaryCTA) && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}
          >
            {primaryCTA && (
              <motion.a
                href={primaryCTALink}
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.9rem 2rem',
                  backgroundColor: '#c9ab72',
                  color: '#0d1f28',
                  textDecoration: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '700',
                  fontSize: '1rem',
                  boxShadow: '0 12px 30px rgba(201,171,114,0.35)',
                  cursor: 'pointer',
                }}
              >
                {primaryCTA} <ArrowUpRight size={17} strokeWidth={2.5} />
              </motion.a>
            )}
            {secondaryCTA && (
              <motion.a
                href={secondaryCTALink}
                whileHover={{ scale: 1.06, y: -4, backgroundColor: 'rgba(255,255,255,0.18)' }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.9rem 2rem',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '700',
                  fontSize: '1rem',
                  border: '2px solid rgba(255,255,255,0.38)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  cursor: 'pointer',
                }}
              >
                {secondaryCTA} <ArrowUpRight size={17} strokeWidth={2.5} />
              </motion.a>
            )}
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
