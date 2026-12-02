import { ArrowUpRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function AdmissionsPage() {
  return (
    <div className="page-container">
      <section className="page-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2400&q=88)',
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>Admissions</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Join our community of learners and discover your place in our school</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>How to Apply</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {[
            {
              step: '01',
              title: 'Schedule a Campus Visit',
              desc: 'Experience our school firsthand. Meet our faculty and see our facilities in action.'
            },
            {
              step: '02',
              title: 'Submit Your Application',
              desc: 'Complete our online application with academic records and personal information.'
            },
            {
              step: '03',
              title: 'Assessment & Interview',
              desc: 'Participate in age-appropriate assessments and interviews with our admissions team.'
            },
            {
              step: '04',
              title: 'Receive Your Decision',
              desc: 'We\'ll notify families of admission decisions and next steps for enrollment.'
            }
          ].map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{
                padding: '2rem',
                backgroundColor: '#f9fafb',
                borderRadius: '0.5rem',
                borderLeft: '4px solid #2563eb'
              }}
            >
              <div style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                color: '#2563eb',
                marginBottom: '1rem'
              }}>
                {item.step}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '600' }}>
                {item.title}
              </h3>
              <p style={{ lineHeight: '1.6', color: '#666' }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Admissions by Division</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { name: 'Primary School', age: 'Ages 3-5', desc: 'Early childhood education focusing on play-based learning' },
              { name: 'Lower School', age: 'Ages 6-8', desc: 'Building strong academic foundations and social skills' },
              { name: 'Middle School', age: 'Ages 9-11', desc: 'Encouraging self-discovery through exploration' },
              { name: 'Upper School', age: 'Ages 12+', desc: 'College preparation and advanced academics' },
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
                <p style={{ color: '#2563eb', fontSize: '0.9rem', fontWeight: '500', marginBottom: '0.75rem' }}>
                  {division.age}
                </p>
                <p style={{ color: '#666', fontSize: '0.95rem' }}>
                  {division.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>What We Look For</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem'
        }}>
          {[
            'Intellectual Curiosity',
            'Academic Potential',
            'Character & Integrity',
            'Collaborative Spirit',
            'Resilience & Growth Mindset',
            'Passion for Learning',
            'Community Contribution',
            'Unique Perspectives'
          ].map((quality, idx) => (
            <motion.div
              key={quality}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}
            >
              <CheckCircle size={20} style={{ color: '#2563eb', flexShrink: 0 }} />
              <span style={{ fontWeight: '500', color: '#333' }}>{quality}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#fef9e7' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Tuition & Financial Aid</h2>
          <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
            We believe financial considerations should not prevent qualified students from attending. We offer need-based financial aid and payment plans.
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { title: 'Financial Aid', desc: 'Need-based aid available to qualifying families' },
              { title: 'Payment Plans', desc: 'Flexible payment options throughout the year' },
              { title: 'Scholarships', desc: 'Merit and need-based scholarships for exceptional students' },
              { title: 'Work-Study', desc: 'Opportunities to offset tuition through campus employment' }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'white',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}
              >
                <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>{item.title}</h4>
                <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Next Steps</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          {[
            {
              title: '📅 Schedule a Visit',
              text: 'Book a personalized campus tour'
            },
            {
              title: '📧 Get Information',
              text: 'Request our admissions packet'
            },
            {
              title: '💬 Ask Questions',
              text: 'Chat with our admissions team'
            }
          ].map((action, idx) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                padding: '1.5rem',
                backgroundColor: '#f0f9ff',
                borderRadius: '0.5rem',
                textAlign: 'center',
                border: '2px solid #2563eb'
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{action.title.split(' ')[0]}</div>
              <p style={{ fontWeight: '500', color: '#333' }}>{action.title.split(' ').slice(1).join(' ')}</p>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '0.5rem' }}>{action.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ready to Begin Your Journey?</h3>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="#contact"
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
            Start Application <ArrowUpRight size={16} style={{ display: 'inline', marginLeft: '0.5rem' }} />
          </a>
          <a
            href="/news-events"
            style={{
              display: 'inline-block',
              padding: '0.75rem 1.5rem',
              backgroundColor: 'white',
              color: '#2563eb',
              textDecoration: 'none',
              borderRadius: '0.375rem',
              fontWeight: '500',
              border: '2px solid #2563eb'
            }}
          >
            View Events
          </a>
        </div>
      </section>
    </div>
  )
}
