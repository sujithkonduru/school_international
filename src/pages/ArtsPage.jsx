import { ArrowUpRight, Music, Palette, Theater } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ArtsPage() {
  return (
    <div className="page-container">
      <section className="page-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=2400&q=88)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)'
        }} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            color: 'white'
          }}
        >
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>The Arts</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Where creativity flourishes and self-expression becomes a way of life</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Arts at Every Level</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
          Here, the arts aren't just elective classes. They're central to how our students learn, express themselves, and discover who they are.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Theater size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Primary School</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Students take the stage and work in the studio from their first years, building confidence and creative expression.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Palette size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Middle School</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Students self-select their artistic focus—from visual arts to performing arts—deepening their skills and knowledge.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Music size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Upper School</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              70% of our students pursue the arts through full productions, gallery exhibitions, and advanced coursework.
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Art Forms & Disciplines</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            {[
              'Visual Arts',
              'Theater & Drama',
              'Music Performance',
              'Dance',
              'Creative Writing',
              'Filmmaking',
              'Photography',
              'Graphic Design',
            ].map((discipline, idx) => (
              <motion.div
                key={discipline}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  fontWeight: '500'
                }}
              >
                {discipline}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Our Faculty</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', marginBottom: '3rem' }}>
          Our arts faculty are real artists—writers, painters, puppeteers, sculptors, performers, and more—guiding students in their creative journeys.
        </p>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { title: 'Professional Artists', desc: 'Award-winning practitioners sharing real-world experience' },
            { title: 'Master Instructors', desc: 'Dedicated mentors with deep expertise in their craft' },
            { title: 'Collaborative Teachers', desc: 'Fostering interdisciplinary creative expression' },
            { title: 'Passionate Advocates', desc: 'Believing deeply in the transformative power of art' },
          ].map((attribute, idx) => (
            <motion.div
              key={attribute.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                padding: '1.5rem',
                border: '2px solid #2563eb',
                borderRadius: '0.5rem',
                textAlign: 'center'
              }}
            >
              <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{attribute.title}</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>{attribute.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#fef9e7' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 'bold' }}>Performances & Exhibitions</h2>
          <p style={{ color: '#666', marginBottom: '2rem' }}>
            Throughout the year, our students showcase their talents in full theatrical productions, gallery exhibitions, concerts, and exhibitions that celebrate artistic achievement.
          </p>
          <a
            href="/news-events"
            style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: '#2563eb',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '0.375rem',
              fontWeight: '500'
            }}
          >
            View Events <ArrowUpRight size={16} style={{ display: 'inline', marginLeft: '0.5rem' }} />
          </a>
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Join Our Creative Community</h3>
        <a
          href="/admissions"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2563eb',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '0.375rem',
            fontWeight: '500'
          }}
        >
          Learn About Admission <ArrowUpRight size={16} style={{ display: 'inline', marginLeft: '0.5rem' }} />
        </a>
      </section>
    </div>
  )
}
