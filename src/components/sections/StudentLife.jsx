import { ArrowRight, Heart, Music2, Trophy, Users } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './StudentLife.css'

const activities = [
  {
    number: '01',
    title: 'Arts & Creativity',
    description: 'Encouraging imagination and self-expression through music, dance, visual arts and theatre.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Colourful art materials ready for a student creative project',
    icon: Music2,
  },
  {
    number: '02',
    title: 'Sports & Athletics',
    description: 'Developing teamwork, discipline, confidence and a healthy competitive spirit.',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Athletes training together on an outdoor track',
    icon: Trophy,
  },
  {
    number: '03',
    title: 'Clubs & Activities',
    description: 'Providing opportunities to explore interests through academic, cultural, technology and community clubs.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Students collaborating around a computer during a project',
    icon: Users,
  },
  {
    number: '04',
    title: 'Leadership & Community',
    description: 'Helping students develop responsibility, communication and leadership through meaningful experiences.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Friends taking part in a community activity together',
    icon: Heart,
  },
]

export function StudentLife() {
  return (
    <section className="student-life" id="student-life" aria-labelledby="student-life-heading">
      <div className="student-life__inner content-width">
        <Reveal className="student-life__intro">
          <span className="eyebrow">Life at Horizon</span>
          <h2 id="student-life-heading">Discover More Beyond the Classroom</h2>
          <p>
            Every student has unique interests, talents and ambitions. We create
            opportunities for students to explore their passions, build friendships
            and develop skills that last a lifetime.
          </p>
        </Reveal>

        <div className="student-life-feature">
          <Reveal className="student-life-feature__image">
            <img
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1600&q=85"
              alt="Students sharing an active, joyful moment as part of school life"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="student-life-feature__copy" delay={0.1}>
            <span className="eyebrow">A life beyond lessons</span>
            <h3>A place for every interest</h3>
            <p>
              School life is richer when students can try something new, spend time
              with people who share their interests and find confidence in their own
              contribution.
            </p>
            <a className="student-life__link" href="#student-life-experiences">
              Discover student life <ArrowRight size={17} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="student-life__activities" id="student-life-experiences">
          <Reveal className="student-life__activities-heading">
            <span className="eyebrow">Find your place</span>
            <h3>Many ways to take part</h3>
          </Reveal>
          <div className="student-life__list">
            {activities.map(({ number, title, description, image, imageAlt, icon: Icon }, index) => (
              <Reveal className="student-life-activity" delay={index % 2 === 0 ? 0 : 0.08} key={title}>
                <div className="student-life-activity__image">
                  <img src={image} alt={imageAlt} loading="lazy" />
                </div>
                <div className="student-life-activity__copy">
                  <span className="student-life-activity__number">{number}</span>
                  <span className="student-life-activity__icon"><Icon size={19} strokeWidth={1.6} /></span>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
