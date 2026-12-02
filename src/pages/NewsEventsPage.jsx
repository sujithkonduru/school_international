import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { HeroHeader } from '../components/sections/HeroHeader'
import images, { getResponsiveImage } from '../data/images'

export default function NewsEventsPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Stay Connected"
        title="News & Events"
        description="Stay connected with what's happening at our school"
        backgroundImage={getResponsiveImage(images.news.hero, 2400, 88)}
        primaryCTA="Upcoming Events"
        primaryCTALink="#events"
        secondaryCTA="Latest News"
        secondaryCTALink="#news"
      />

      <section id="events" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Upcoming Events</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {images.news.events.map((event, idx) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', backgroundColor: 'white' }}
            >
              <img
                src={getResponsiveImage(event.image, 400, 85)}
                alt={event.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                loading="lazy"
              />
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: '600', color: '#0d1f28' }}>{event.title}</h3>
                <p style={{ lineHeight: '1.6', color: '#666', marginBottom: '1rem' }}>
                  Join us for this exciting event in our school calendar.
                </p>
                <a href="#" style={{ color: '#c9ab72', textDecoration: 'none', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                  Learn More <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="news" style={{ padding: '4rem 2rem', backgroundColor: '#f0f9ff', marginTop: '3rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', fontWeight: 'bold' }}>Latest News</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {images.news.articles.map((article, idx) => (
              <motion.div
                key={article.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ borderRadius: '0.5rem', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', backgroundColor: 'white' }}
              >
                <img
                  src={getResponsiveImage(article.image, 400, 85)}
                  alt={article.title}
                  style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  loading="lazy"
                />
                <div style={{ padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem', color: '#0d1f28' }}>{article.title}</h4>
                  <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                    Read about the latest achievements and happenings at our school.
                  </p>
                  <a href="#" style={{ color: '#c9ab72', textDecoration: 'none', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    Read More <ArrowUpRight size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: '#0d1f28' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>Stay in the Loop</h3>
        <p style={{ marginBottom: '1.5rem', color: 'rgba(255,255,255,0.7)' }}>Subscribe to our newsletter for event updates and school news</p>
        <a
          href="/contact"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.85rem 1.75rem', backgroundColor: '#c9ab72',
            color: '#0d1f28', textDecoration: 'none', borderRadius: '0.5rem', fontWeight: '700'
          }}
        >
          Get in Touch <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}
