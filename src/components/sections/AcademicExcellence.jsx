import { ArrowUpRight, Atom, BookOpen, Globe2, Lightbulb } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './AcademicExcellence.css'

const pillars = [
  {
    icon: BookOpen,
    title: 'Academic Excellence',
    description: 'Strong foundations, intellectual curiosity and a commitment to continuous learning.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Learning',
    description: 'Technology-enabled learning, research and practical experiences.',
  },
  {
    icon: Atom,
    title: 'Critical Thinking',
    description: 'Encouraging independent thought, analysis and problem-solving.',
  },
  {
    icon: Globe2,
    title: 'Global Perspective',
    description: 'Building cultural awareness, communication and an understanding of the wider world.',
  },
]

export function AcademicExcellence() {
  return (
    <section className="academic-excellence" id="academics" aria-labelledby="academic-excellence-heading">
      <div className="academic-excellence__inner content-width">
        <Reveal className="academic-excellence__intro">
          <span className="eyebrow">The Horizon approach</span>
          <h2 id="academic-excellence-heading">Learning That Inspires Possibility</h2>
          <p>
            We believe education should extend beyond textbooks. Through thoughtful teaching,
            meaningful experiences and an environment that encourages curiosity, we help
            students develop the knowledge and confidence to shape their future.
          </p>
        </Reveal>

        <div className="academic-feature">
          <Reveal className="academic-feature__image">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1500&q=85"
              alt="Students sharing ideas and solving a problem together"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="academic-feature__copy" delay={0.1}>
            <span className="eyebrow">A thoughtful foundation</span>
            <h3>A Foundation for Lifelong Learning</h3>
            <p>
              Learning begins with a good question. Through inquiry, discussion and
              hands-on experiences, students learn to examine ideas, connect what they
              know and approach new challenges with confidence.
            </p>
            <a className="academic-feature__link" href="#divisions">
              Discover our academics <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="academic-pillars">
          <Reveal className="academic-pillars__intro">
            <span className="eyebrow">Four pillars of learning</span>
          </Reveal>
          <div className="academic-pillars__grid">
            {pillars.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="academic-pillar" delay={index * 0.06} key={title}>
                <span className="academic-pillar__icon"><Icon size={20} strokeWidth={1.6} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <section className="academic-environment" aria-labelledby="academic-environment-heading">
        <Reveal className="academic-environment__image">
          <img
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=2200&q=85"
            alt="A well-equipped science laboratory ready for students to explore"
            loading="lazy"
          />
        </Reveal>
        <Reveal className="academic-environment__copy content-width">
          <div>
            <span className="eyebrow">A place to explore</span>
            <h3 id="academic-environment-heading">Where Ideas Become Understanding</h3>
          </div>
          <p>
            In collaborative classrooms and purpose-built learning spaces, students can
            test an idea, share a perspective and learn from what happens next.
          </p>
        </Reveal>
      </section>
    </section>
  )
}
