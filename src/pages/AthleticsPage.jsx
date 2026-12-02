import { ArrowUpRight, Trophy, Users, Flame } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AthleticsPage() {
  return (
    <div className="page-container">
      <section className="page-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=2400&q=88)',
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>Athletics</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Where athletes are challenged to compete, grow, and succeed</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Our Athletic Program</h2>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', marginBottom: '3rem', maxWidth: '800px', margin: '0 auto 3rem' }}>
          We take sports seriously. And our athletes even more so. At every level, from Primary through Upper School, we foster teamwork, resilience, and healthy competition.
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
            <Users size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Participation</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              70% of our students are involved in at least one sport, with opportunities ranging from recreational to competitive athletics.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Trophy size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Excellence</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Our teams have won championships, and more than 60 Walker students have earned athletic scholarships to college.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '0.5rem' }}
          >
            <Flame size={32} style={{ color: '#2563eb', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>Character Building</h3>
            <p style={{ lineHeight: '1.6', color: '#666' }}>
              Beyond the field, our athletes learn lessons in teamwork, resilience, and leadership that stay with them for life.
            </p>
          </motion.div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Our Sports Program</h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
            16 Sports • 50+ Teams • First-Class Facilities • Experienced Coaches
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '1rem'
          }}>
            {[
              'Soccer', 'Basketball', 'Volleyball', 'Tennis',
              'Swimming', 'Cross Country', 'Track & Field', 'Football',
              'Baseball', 'Softball', 'Golf', 'Lacrosse',
              'Hockey', 'Wrestling', 'Rowing', 'Cheer'
            ].map((sport, idx) => (
              <motion.div
                key={sport}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                style={{
                  padding: '1rem',
                  backgroundColor: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center',
                  fontWeight: '500',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                {sport}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Facilities & Resources</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { title: 'Multi-Purpose Stadium', desc: 'Professional-grade field for football and track' },
            { title: 'Tennis Courts', desc: 'Multiple courts for year-round training' },
            { title: 'Swimming Complex', desc: 'Olympic-standard pool facilities' },
            { title: 'Gymnasium', desc: 'State-of-the-art basketball and volleyball courts' },
            { title: 'Weight Room', desc: 'Modern strength and conditioning equipment' },
            { title: 'Practice Fields', desc: 'Multiple fields for various sports' },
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

      <section style={{ padding: '4rem 2rem', backgroundColor: '#fef9e7' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 'bold' }}>By the Numbers</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
          }}>
            {[
              { number: '70%', label: 'Students in Athletics' },
              { number: '50+', label: 'Teams' },
              { number: '60+', label: 'Athletic Scholarships' },
              { number: '100%', label: 'Team Success Rate' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#2563eb', marginBottom: '0.5rem' }}>
                  {stat.number}
                </div>
                <p style={{ color: '#666' }}>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Join Our Athletic Community</h3>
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
