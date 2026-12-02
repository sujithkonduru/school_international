import { ArrowRight } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './CampusFacilities.css'

const facilities = [
  {
    name: 'Science & Innovation Labs',
    description: 'Dedicated spaces for experiments, research, and hands-on discovery.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Students exploring ideas in a science laboratory',
  },
  {
    name: 'Library & Learning Commons',
    description: 'A peaceful environment for reading, research, and independent learning.',
    image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Bookshelves and quiet study areas in a school library',
  },
  {
    name: 'Sports & Recreation',
    description: 'Facilities that encourage physical fitness, teamwork, and healthy competition.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Athletes training together on an outdoor track',
  },
  {
    name: 'Arts & Creative Spaces',
    description: 'Dedicated spaces for music, visual arts, dance, and creative expression.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Art supplies arranged for a student creative project',
  },
]

export function CampusFacilities() {
  return (
    <section className="campus-facilities" id="campus" aria-labelledby="campus-facilities-heading">
      <div className="campus-facilities__inner content-width">
        <Reveal className="campus-facilities__intro">
          <span className="eyebrow">Our campus</span>
          <h2 id="campus-facilities-heading">Spaces Designed for Discovery</h2>
          <p>
            Our campus provides a welcoming and inspiring environment where students
            can explore their interests, develop new skills, and learn with confidence.
          </p>
        </Reveal>

        <div className="campus-featured">
          <Reveal className="campus-featured__image">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1500&q=85"
              alt="A bright classroom where students learn and share ideas together"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="campus-featured__copy" delay={0.1}>
            <span className="campus-facility__label">A place to begin</span>
            <h3>Modern Classrooms</h3>
            <p>
              Bright, comfortable classrooms equipped to support interactive learning.
              Flexible spaces help students listen, contribute and work together.
            </p>
            <a className="campus-facilities__link" href="#contact">
              Come see for yourself <ArrowRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="campus-facility-grid">
          {facilities.map(({ name, description, image, imageAlt }, index) => (
            <Reveal className="campus-facility" delay={index % 2 === 0 ? 0 : 0.08} key={name}>
              <div className="campus-facility__image">
                <img src={image} alt={imageAlt} loading="lazy" />
              </div>
              <div className="campus-facility__copy">
                <span className="campus-facility__label">0{index + 2}</span>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="campus-outdoors">
          <Reveal className="campus-outdoors__copy">
            <span className="campus-facility__label">Room to breathe</span>
            <h3>Outdoor Spaces</h3>
            <p>
              Green surroundings and open areas for recreation and outdoor learning.
              Time outside offers a welcome change of pace and a new way to explore.
            </p>
          </Reveal>
          <Reveal className="campus-outdoors__image" delay={0.1}>
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85"
              alt="Open green fields and trees in a peaceful outdoor setting"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
