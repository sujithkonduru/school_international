import { ArrowUpRight, Beaker, BookOpen, Award } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AcademicsPage() {
  return (
    <div className="page-container">
      <section className="page-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=2400&q=88)',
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>Academics</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Where students turn curiosity into possibility through excellence and discovery</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Our Approach</h2>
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
            <Beaker size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>STEM Excellence</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              As Cobb County's top school for STEM education, our students access state-of-the-art labs, research studios, and hands-on learning experiences in our Warren Science & Technology Building.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <BookOpen size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Humanities</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              A robust humanities curriculum teaches students to ask the big questions and to speak, write and think for themselves with clarity and purpose.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Award size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>College Preparation</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              With a 100% college acceptance rate and numerous Fulbright scholars, we prepare students for success in higher education and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>School Divisions</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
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
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'white',
                  borderRadius: '0.5rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                <h4 style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{division.name}</h4>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>
                  {division.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Featured Facilities</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { title: 'Warren Science & Technology Building', desc: 'State-of-the-art labs and research studios' },
            { title: 'Advanced Research Studios', desc: 'Cutting-edge equipment for hands-on learning' },
            { title: 'Garden Roof Laboratory', desc: 'Living laboratory for environmental science' },
            { title: 'Technology Center', desc: 'Digital innovation and computer science labs' },
          ].map((facility, idx) => (
            <motion.div
              key={facility.title}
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
              <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{facility.title}</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>{facility.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Experience Our Academics</h3>
        <p style={{ marginBottom: '1.5rem', color: '#333' }}>Schedule a campus visit to see our learning spaces in action</p>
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
          Book a Visit <ArrowUpRight size={16} style={{ display: 'inline', marginLeft: '0.5rem' }} />
        </a>
      </section>
    </div>
  )
}
