import { ArrowUpRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function AdmissionsPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Welcome to Our Community"
        title="Admissions"
        description="Join our community of learners and discover your place in our school"
        backgroundImage={getResponsiveImage(images.admissions.hero, 2400, 88)}
        primaryCTA="Start Application"
        primaryCTALink="#apply"
        secondaryCTA="Book a Visit"
        secondaryCTALink="#visit"
      />

      <section id="apply" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>How to Apply</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {[
            { step: '01', title: 'Schedule a Campus Visit', desc: 'Experience our school firsthand.' },
            { step: '02', title: 'Submit Your Application', desc: 'Complete our online application.' },
            { step: '03', title: 'Assessment & Interview', desc: 'Meet with our admissions team.' },
            { step: '04', title: 'Receive Your Decision', desc: 'Get notified of your status.' },
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem', borderLeft: '4px solid #c9ab72' }}
            >
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#c9ab72', marginBottom: '1rem' }}>{item.step}</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '600' }}>{item.title}</h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="visit" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Admissions by Division</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {images.admissions.divisions.map((division, idx) => (
              <motion.div
                key={division.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <img
                  src={getResponsiveImage(division.image, 400, 85)}
                  alt={division.name}
                  style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                  loading="lazy"
                />
                <div style={{ padding: '1.5rem', backgroundColor: 'white' }}>
                  <h4 style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{division.name}</h4>
                  <p style={{ color: '#666', fontSize: '0.95rem' }}>Join our thriving academic community</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="aid" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>What We Look For</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          {[
            'Intellectual Curiosity', 'Academic Potential', 'Character & Integrity',
            'Collaborative Spirit', 'Resilience & Growth Mindset', 'Passion for Learning',
            'Community Contribution', 'Unique Perspectives',
          ].map((quality, idx) => (
            <motion.div
              key={quality}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}
            >
              <CheckCircle size={20} style={{ color: '#c9ab72', flexShrink: 0 }} />
              <span style={{ fontWeight: '500', color: '#333' }}>{quality}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'white' }}>Ready to Begin Your Journey?</h3>
        <a
          href="/contact"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 1.75rem', backgroundColor: '#c9ab72',
            color: '#0d1f28', textDecoration: 'none', borderRadius: '0.5rem', fontWeight: '700'
          }}
        >
          Contact Admissions <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
