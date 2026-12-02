import { ArrowUpRight, Music, Palette, Theater } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function ArtsPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Creativity and Expression"
        title="The Arts"
        description="Where creativity flourishes and self-expression becomes a way of life"
        backgroundImage={getResponsiveImage(images.arts.hero, 2400, 88)}
        primaryCTA="Explore Programs"
        primaryCTALink="#programs"
        secondaryCTA="Art Disciplines"
        secondaryCTALink="#disciplines"
      />

      <section id="programs" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center', fontWeight: 'bold' }}>Arts at Every Level</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', maxWidth: '800px', margin: '0 auto 3rem' }}>
          Here, the arts aren't just elective classes. They're central to how our students learn, express themselves, and discover who they are.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { Icon: Theater, title: 'Primary School', desc: 'Students take the stage and work in the studio from their first years, building confidence and creative expression.' },
            { Icon: Palette, title: 'Middle School', desc: 'Students self-select their artistic focus—from visual arts to performing arts—deepening their skills and knowledge.' },
            { Icon: Music, title: 'Upper School', desc: '70% of our students pursue the arts through full productions, gallery exhibitions, and advanced coursework.' },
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

      <section id="disciplines" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Art Forms & Disciplines</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {images.arts.disciplines.map((discipline, idx) => (
              <motion.div
                key={discipline.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
              >
                <img
                  src={getResponsiveImage(discipline.image, 300, 85)}
                  alt={discipline.name}
                  style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                  loading="lazy"
                />
                <div style={{ padding: '1rem', backgroundColor: 'white', textAlign: 'center' }}>
                  <h4 style={{ fontWeight: '600', fontSize: '0.95rem' }}>{discipline.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}>Our Faculty</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', maxWidth: '700px', margin: '0 auto' }}>
          Our arts faculty are real artists—writers, painters, puppeteers, sculptors, performers, and more—guiding students in their creative journeys.
        </p>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Join Our Creative Community</h3>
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
