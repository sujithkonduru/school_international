import { ArrowUpRight, Beaker, BookOpen, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function AcademicsPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Excellence in Learning"
        title="Academics"
        description="Where students turn curiosity into possibility through excellence and discovery"
        backgroundImage={getResponsiveImage(images.academics.hero, 2400, 88)}
        primaryCTA="Explore Programs"
        primaryCTALink="#approach"
        secondaryCTA="View Facilities"
        secondaryCTALink="#facilities"
      />

      <section id="approach" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Our Approach</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { Icon: Beaker, title: 'STEM Excellence', desc: 'As the top school for STEM education, our students access state-of-the-art labs, research studios, and hands-on learning experiences in our Warren Science & Technology Building.' },
            { Icon: BookOpen, title: 'Humanities', desc: 'A robust humanities curriculum teaches students to ask the big questions and to speak, write and think for themselves with clarity and purpose.' },
            { Icon: Award, title: 'College Preparation', desc: 'With a 100% college acceptance rate and numerous Fulbright scholars, we prepare students for success in higher education and beyond.' },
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

      <section id="divisions" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>School Divisions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { name: 'Primary School', desc: 'Building foundation in critical thinking and discovery' },
              { name: 'Lower School', desc: 'Deepening academic skills and intellectual curiosity' },
              { name: 'Middle School', desc: 'Self-discovery through rigorous academics and exploration' },
              { name: 'Upper School', desc: 'Advanced coursework and college preparation' },
            ].map((division, idx) => (
              <motion.div
                key={division.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ padding: '1.5rem', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <h4 style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{division.name}</h4>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>{division.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="facilities" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Featured Facilities</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {images.academics.facilities.map((facility) => (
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
                <p style={{ color: '#666', fontSize: '0.9rem' }}>Advanced learning environment</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Experience Our Academics</h3>
        <p style={{ marginBottom: '1.5rem', color: 'rgba(255,255,255,0.7)' }}>Schedule a campus visit to see our learning spaces in action</p>
        <a
          href="/admissions#visit"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 1.75rem', backgroundColor: '#c9ab72',
            color: '#0d1f28', textDecoration: 'none', borderRadius: '0.5rem', fontWeight: '700'
          }}
        >
          Book a Visit <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
