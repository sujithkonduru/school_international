import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function AboutPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Discover Our Community"
        title="Our Story"
        description="Learn what makes our school a place where minds thrive and futures are shaped"
        backgroundImage={getResponsiveImage(images.about.hero, 2400, 88)}
        primaryCTA="Our Mission"
        primaryCTALink="#mission"
        secondaryCTA="Honor Code"
        secondaryCTALink="#honor"
      />

      <section id="mission" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Our Mission</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              We inspire transformative learning through meaningful relationships, academic excellence and unique opportunities that prepare our students for the world ahead.
            </p>
          </motion.div>

          <motion.div
            id="values"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Our Values</h3>
            <ul style={{ lineHeight: '1.8', color: '#666' }}>
              <li>✓ Academic Excellence</li>
              <li>✓ Integrity & Honor</li>
              <li>✓ Community & Belonging</li>
              <li>✓ Innovation & Creativity</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Our Commitment</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Every student is encouraged to try everything, embrace challenges, and discover their unique path to success in a supportive and inclusive environment.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="honor" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>The Honor Code</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {['Truth', 'Respect of Property', 'Academic Honesty', 'Defending the Code'].map((principle, idx) => (
              <motion.div
                key={principle}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '0.5rem', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <h4 style={{ fontWeight: '600', fontSize: '1.1rem' }}>{principle}</h4>
                <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  A core principle guiding how we treat each other and our community
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="numbers" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>By The Numbers</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          {[
            { number: '10+', label: 'Years as Top Private School' },
            { number: '100%', label: 'College Acceptance Rate' },
            { number: '70%', label: 'Students in Arts Programs' },
            { number: '70%', label: 'Students in Sports' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#c9ab72', marginBottom: '0.5rem' }}>
                {stat.number}
              </div>
              <p style={{ color: '#666' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Ready to Learn More?</h3>
        <a
          href="/admissions"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 1.75rem', backgroundColor: '#c9ab72',
            color: '#0d1f28', textDecoration: 'none', borderRadius: '0.5rem', fontWeight: '700'
          }}
        >
          Explore Admissions <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
