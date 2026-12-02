import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AboutPage() {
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>Our Story</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Discover what makes our school a place where minds thrive and futures are shaped</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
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

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>The Honor Code</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {['Truth', 'Respect of Property', 'Academic Honesty', 'Defending the Code'].map((principle, idx) => (
              <motion.div
                key={principle}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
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

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>By The Numbers</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { number: '10', label: 'Years as Cobb County\'s Best Private School' },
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
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#2563eb', marginBottom: '0.5rem' }}>
                {stat.number}
              </div>
              <p style={{ color: '#666' }}>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Ready to Learn More?</h3>
        <a
          href="/admissions"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            backgroundColor: '#2563eb',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '0.375rem',
            fontWeight: '500',
            marginRight: '1rem'
          }}
        >
          Explore Admissions <ArrowUpRight size={16} style={{ display: 'inline', marginLeft: '0.5rem' }} />
        </a>
      </section>
    </div>
  )
}
