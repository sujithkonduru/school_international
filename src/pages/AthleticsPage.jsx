import { ArrowUpRight, Trophy, Users, Flame } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function AthleticsPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Competition & Excellence"
        title="Athletics"
        description="Where athletes are challenged to compete, grow, and succeed"
        backgroundImage={getResponsiveImage(images.athletics.hero, 2400, 88)}
        primaryCTA="Our Sports"
        primaryCTALink="#sports"
        secondaryCTA="Facilities"
        secondaryCTALink="#facilities"
      />

      <section id="program" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Our Athletic Program</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { Icon: Users, title: 'Participation', desc: '70% of our students are involved in at least one sport, with opportunities ranging from recreational to competitive athletics.' },
            { Icon: Trophy, title: 'Excellence', desc: 'Our teams have won championships, and more than 60 students have earned athletic scholarships to college.' },
            { Icon: Flame, title: 'Character Building', desc: 'Beyond the field, our athletes learn lessons in teamwork, resilience, and leadership that stay with them for life.' },
          ].map(({ Icon, title, desc }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
            >
              <Icon size={32} style={{ color: '#c9ab72', marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>{title}</h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="sports" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Sports Offered</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            {['Soccer', 'Basketball', 'Volleyball', 'Tennis', 'Swimming', 'Cross Country', 'Track & Field', 'Football', 'Baseball', 'Softball', 'Golf', 'Lacrosse'].map((sport, idx) => (
              <motion.div
                key={sport}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                style={{ padding: '1rem', backgroundColor: 'white', borderRadius: '0.5rem', textAlign: 'center', fontWeight: '500', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                {sport}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Facilities & Resources</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {images.athletics.facilities.map((facility) => (
            <motion.div
              key={facility.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -10 }}
              style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
            >
              <img
                src={getResponsiveImage(facility.image, 400, 85)}
                alt={facility.name}
                style={{ width: '100%', height: '250px', objectFit: 'cover' }}
                loading="lazy"
              />
              <div style={{ padding: '1.5rem', backgroundColor: 'white' }}>
                <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{facility.name}</h4>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>World-class athletic facility</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Join Our Athletic Community</h3>
        <a
          href="/admissions"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 1.75rem', backgroundColor: '#c9ab72',
            color: '#0d1f28', textDecoration: 'none', borderRadius: '0.5rem', fontWeight: '700'
          }}
        >
          Learn About Admission <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
