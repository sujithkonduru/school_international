import { ArrowUpRight, BookOpen, Globe2, Lightbulb } from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './AboutSection.css'

const approach = [
  {
    icon: BookOpen,
    title: 'Academic excellence',
    description: 'A challenging, connected curriculum helps students build strong foundations and take their ideas further.',
  },
  {
    icon: Lightbulb,
    title: 'Individual growth',
    description: 'Teachers know each learner well, making room for confidence, character, and progress at every pace.',
  },
  {
    icon: Globe2,
    title: 'Global perspective',
    description: 'Through different viewpoints and shared experiences, students learn to meet the wider world with care.',
  },
]

const statistics = [
  { value: '25+', label: 'Years of educational excellence' },
  { value: '20+', label: 'Student activities' },
  { value: '15+', label: 'Learning facilities' },
]

export function AboutSection() {
  return (
    <section className="about-editorial" id="our-school" aria-labelledby="about-heading">
      <div className="about-editorial__intro content-width">
        <Reveal>
          <span className="eyebrow">About Horizon</span>
          <h2 id="about-heading">An Education That Goes Beyond the Classroom</h2>
          <p>
            We help students grow into thoughtful, capable people—building knowledge,
            confidence, and a lasting curiosity about the world around them.
          </p>
        </Reveal>
      </div>

      <div className="about-editorial__story content-width">
        <figure className="about-story__image">
          <Reveal>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85"
              alt="Students sharing ideas and learning together in a bright classroom"
              loading="lazy"
            />
          </Reveal>
          <figcaption>Learning with purpose, every day</figcaption>
        </figure>
        <Reveal className="about-story__copy" delay={0.1}>
          <span className="eyebrow">Learning with intention</span>
          <h3>A Place to Discover Your Potential</h3>
          <p>
            At Horizon, education is both a strong academic foundation and the freedom
            to discover what inspires you. Students are encouraged to ask good
            questions, make meaningful connections, and learn through experience.
          </p>
          <p>
            With attentive teachers and a welcoming community beside them, every
            learner can take on new challenges and find a path that feels their own.
          </p>
          <a className="about-story__link" href="#academics">
            Discover our story <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      <div className="about-approach content-width">
        <Reveal className="about-approach__heading">
          <span className="eyebrow">Our educational approach</span>
          <h2>Strong foundations. Room to grow.</h2>
        </Reveal>
        <div className="about-approach__grid">
          {approach.map(({ icon: Icon, title, description }, index) => (
            <Reveal className="about-approach__item" delay={index * 0.08} key={title}>
              <span className="about-approach__icon"><Icon size={19} strokeWidth={1.6} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="about-statistics">
        <div className="about-statistics__inner content-width">
          <div className="about-statistics__intro">
            <span className="eyebrow">A community at a glance</span>
            <p>Illustrative demo figures for this sample school website.</p>
          </div>
          {statistics.map(({ value, label }) => (
            <div className="about-statistics__item" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
