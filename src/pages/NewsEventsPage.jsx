import { ArrowUpRight, Calendar, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function NewsEventsPage() {
  return (
    <div className="page-container">
      <section className="page-hero" style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1505373877703-112a580e98a3?auto=format&fit=crop&w=2400&q=88)',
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
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>News & Events</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '600px' }}>Stay connected with what's happening at our school</p>
        </motion.div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Upcoming Events</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {[
            {
              title: 'Fall Musical Production',
              date: 'December 15-17, 2024',
              location: 'Main Theater',
              desc: 'Join us for our spectacular fall musical featuring student performers from our upper school.',
              category: 'Arts'
            },
            {
              title: 'Science Fair & Exhibition',
              date: 'January 10, 2025',
              location: 'Warren Science Building',
              desc: 'Celebrate student research and innovation in our annual science fair competition.',
              category: 'Academics'
            },
            {
              title: 'Winter Athletics Tournament',
              date: 'January 20-22, 2025',
              location: 'Campus Stadium',
              desc: 'Watch our winter sports teams compete in basketball, swimming, and wrestling events.',
              category: 'Athletics'
            },
            {
              title: 'Parent-Student Art Exhibition',
              date: 'February 5, 2025',
              location: 'Campus Gallery',
              desc: 'An evening celebrating visual arts created by our students throughout the year.',
              category: 'Arts'
            },
            {
              title: 'Academic Symposium',
              date: 'February 15, 2025',
              location: 'Main Auditorium',
              desc: 'Students present research projects and scholarly work to the community.',
              category: 'Academics'
            },
            {
              title: 'Spring Sports Day',
              date: 'March 10, 2025',
              location: 'Athletic Complex',
              desc: 'A celebration of spring athletics with competitions and community participation.',
              category: 'Athletics'
            }
          ].map((event, idx) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              style={{
                padding: '2rem',
                backgroundColor: '#f9fafb',
                borderRadius: '0.5rem',
                borderLeft: '4px solid #2563eb',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{
                display: 'inline-block',
                width: 'fit-content',
                padding: '0.25rem 0.75rem',
                backgroundColor: '#dbeafe',
                color: '#1e40af',
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                fontWeight: '600',
                marginBottom: '0.75rem'
              }}>
                {event.category}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontWeight: '600' }}>
                {event.title}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#666' }}>
                <Calendar size={16} />
                <span style={{ fontSize: '0.9rem' }}>{event.date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#666' }}>
                <MapPin size={16} />
                <span style={{ fontSize: '0.9rem' }}>{event.location}</span>
              </div>
              <p style={{ lineHeight: '1.6', color: '#666', marginBottom: '1rem', flex: 1 }}>
                {event.desc}
              </p>
              <a
                href="#contact"
                style={{
                  color: '#2563eb',
                  textDecoration: 'none',
                  fontWeight: '500',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  width: 'fit-content'
                }}
              >
                Learn More <ArrowUpRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Latest News</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                date: 'December 10, 2024',
                title: 'Walker Ranked Top Private School in Cobb County for 10th Year',
                excerpt: 'Niche has recognized our commitment to academic excellence and student success for the tenth consecutive year.',
                image: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88)'
              },
              {
                date: 'December 5, 2024',
                title: '60+ Students Earn Athletic Scholarships',
                excerpt: 'Our commitment to athletics excellence continues as more Walker athletes are recruited to college programs.',
                image: 'url(https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=400&q=88)'
              },
              {
                date: 'November 28, 2024',
                title: 'New Warren Science Building Opens Advanced Research Labs',
                excerpt: 'State-of-the-art facilities enable students to conduct groundbreaking research and innovative experiments.',
                image: 'url(https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=400&q=88)'
              },
              {
                date: 'November 20, 2024',
                title: '70% of Students Participate in Arts Programs',
                excerpt: 'From visual arts to performing arts, our vibrant arts community continues to thrive and inspire.',
                image: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=88)'
              },
              {
                date: 'November 15, 2024',
                title: '100% College Acceptance Rate Achieved',
                excerpt: 'Every Walker graduate this year has been accepted to their college of choice, with many earning merit scholarships.',
                image: 'url(https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=400&q=88)'
              },
              {
                date: 'November 10, 2024',
                title: 'Fulbright Scholars Among Recent Alumni',
                excerpt: 'Walker graduates continue to achieve excellence, with several recipients of prestigious Fulbright scholarships.',
                image: 'url(https://images.unsplash.com/photo-1427504494785-cdbed26d4e34?auto=format&fit=crop&w=400&q=88)'
              }
            ].map((article, idx) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                style={{
                  borderRadius: '0.5rem',
                  overflow: 'hidden',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  backgroundColor: 'white'
                }}
              >
                <div style={{
                  backgroundImage: article.image,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  height: '200px'
                }} />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ fontSize: '0.85rem', color: '#2563eb', fontWeight: '600', marginBottom: '0.5rem' }}>
                    {article.date}
                  </div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem', color: '#333' }}>
                    {article.title}
                  </h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                    {article.excerpt}
                  </p>
                  <a
                    href="#"
                    style={{
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontWeight: '500',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    Read More <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center', fontWeight: 'bold' }}>Calendar Highlights</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {[
            { month: 'December', events: ['Fall Musical', 'Holiday Celebrations', 'Winter Break'] },
            { month: 'January', events: ['Science Fair', 'Winter Sports', 'New Year Events'] },
            { month: 'February', events: ['Art Exhibition', 'Academic Symposium', 'Winter Sports'] },
            { month: 'March', events: ['Spring Sports', 'Alumni Events', 'Open Houses'] },
            { month: 'April', events: ['Spring Performance', 'Community Service', 'Field Days'] },
            { month: 'May', events: ['Graduation', 'Year-End Celebrations', 'Summer Programs'] }
          ].map((calendar, idx) => (
            <motion.div
              key={calendar.month}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                padding: '1.5rem',
                backgroundColor: '#f9fafb',
                borderRadius: '0.5rem',
                border: '2px solid #e5e7eb'
              }}
            >
              <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: '#2563eb' }}>
                {calendar.month}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {calendar.events.map((event) => (
                  <li key={event} style={{ padding: '0.5rem 0', color: '#666', borderBottom: '1px solid #e5e7eb' }}>
                    • {event}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#fef3c7' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Stay in the Loop</h3>
        <p style={{ marginBottom: '1.5rem', color: '#333' }}>Subscribe to our newsletter for event updates and school news</p>
        <div style={{ display: 'flex', gap: '0.5rem', maxWidth: '400px', margin: '0 auto' }}>
          <input
            type="email"
            placeholder="Enter your email"
            style={{
              flex: 1,
              padding: '0.75rem',
              border: '2px solid #2563eb',
              borderRadius: '0.375rem',
              fontSize: '0.95rem'
            }}
          />
          <button
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Subscribe
          </button>
        </div>
      </section>
    </div>
  )
}
