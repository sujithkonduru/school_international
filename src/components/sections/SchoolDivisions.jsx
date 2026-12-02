import { ArrowRight } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './SchoolDivisions.css'

const divisions = [
  {
    name: 'Early Years',
    age: '3–5 Years',
    description: 'A nurturing environment where curiosity, creativity and foundational learning begin.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Young children learning and exploring together',
  },
  {
    name: 'Primary School',
    age: '6–10 Years',
    description: 'Building strong foundations through exploration, confidence and meaningful learning experiences.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'A student reading and discovering new ideas',
  },
  {
    name: 'Middle School',
    age: '11–13 Years',
    description: 'Encouraging independent thinking, collaboration and deeper academic exploration.',
    image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Students working together on a classroom project',
  },
  {
    name: 'Senior School',
    age: '14–18 Years',
    description: 'Preparing students for higher education, leadership and global opportunities.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Senior students learning together and preparing for what comes next',
  },
]

export function SchoolDivisions() {
  return (
    <section className="school-divisions" id="divisions" aria-labelledby="school-divisions-heading">
      <div className="school-divisions__intro content-width">
        <Reveal>
          <span className="eyebrow">Our academic divisions</span>
          <h2 id="school-divisions-heading">Learning at Every Stage</h2>
          <p>
            Every stage of a student&apos;s journey brings new opportunities to explore,
            discover and grow. Our educational approach evolves with each learner.
          </p>
        </Reveal>
      </div>

      <div className="school-divisions__list content-width">
        {divisions.map((division, index) => (
          <Reveal className="school-division" delay={index % 2 === 0 ? 0 : 0.08} key={division.name}>
            <div className="school-division__image">
              <img src={division.image} alt={division.imageAlt} loading="lazy" />
            </div>
            <div className="school-division__content">
              <span className="school-division__age">{division.age}</span>
              <h3>{division.name}</h3>
              <p>{division.description}</p>
              <a className="school-division__link" href="#admissions">
                Explore division <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
