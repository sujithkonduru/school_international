import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  FileText,
  ListChecks,
  UsersRound,
} from 'lucide-react'
import { Reveal } from '../common/Reveal'
import './Admissions.css'

const admissionsSteps = [
  {
    title: 'Submit an Enquiry',
    description: 'Tell us a little about your family and the year level you are considering.',
  },
  {
    title: 'Schedule a Campus Visit',
    description: 'Meet our community and experience a school day at Horizon.',
  },
  {
    title: 'Complete the Application',
    description: 'Share the application form and supporting documents with our team.',
  },
  {
    title: 'Student Assessment & Interaction',
    description: 'We learn about each student through an age-appropriate meeting.',
  },
  {
    title: 'Admission Confirmation',
    description: 'Our admissions team will explain the offer and next steps for enrolment.',
  },
]

const importantInformation = [
  {
    title: 'Age requirements',
    description:
      'Illustrative entry ages range from 3 to 18 years. Year-level placement considers age and previous learning.',
    Icon: UsersRound,
  },
  {
    title: 'Required documents',
    description:
      'Families may be asked for proof of age, recent school reports, and relevant health and learning records.',
    Icon: FileText,
  },
  {
    title: 'Application procedure',
    description:
      'Enquire, arrange a visit, submit an application, and meet with our team. Places are offered subject to availability.',
    Icon: ListChecks,
  },
  {
    title: 'Academic year',
    description:
      'For this demo, the academic year is shown as September through June, with applications considered year-round.',
    Icon: CalendarDays,
  },
]

export function Admissions() {
  return (
    <section className="admissions" id="admissions" aria-labelledby="admissions-heading">
      <div className="content-width">
        <div className="admissions__introduction">
          <Reveal className="admissions__intro-copy">
            <span className="eyebrow">Admissions</span>
            <h2 id="admissions-heading">Begin Your Journey at Horizon</h2>
            <p className="admissions__lead">
              Every great journey begins with an opportunity. Discover how your child
              can become part of the Horizon International School community.
            </p>
            <p className="admissions__welcome">
              We welcome prospective parents and students to get to know our school,
              ask questions, and explore the possibilities ahead.
            </p>
            <div className="admissions__actions">
              <a
                className="button button--gold"
                href="#contact-form"
              >
                Enquire Now <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="admissions__program-link" href="#academics">
                Explore Our Programs <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="admissions__image" delay={0.1}>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=85"
              alt="Students learning together in a bright classroom"
              loading="lazy"
            />
            <span>Find a place to learn, grow and belong.</span>
          </Reveal>
        </div>

        <div className="admissions__process" aria-labelledby="admissions-process-heading">
          <Reveal className="admissions__section-heading">
            <span className="eyebrow">A clear path forward</span>
            <h3 id="admissions-process-heading">The Admissions Process</h3>
            <p>Our team is here to guide your family at every step.</p>
          </Reveal>
          <ol className="admissions__timeline">
            {admissionsSteps.map(({ title, description }, index) => (
              <li className="admissions__step" key={title}>
                <span className="admissions__step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h4>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="admissions__information" aria-labelledby="admissions-info-heading">
          <Reveal className="admissions__section-heading">
            <span className="eyebrow">Plan with confidence</span>
            <h3 id="admissions-info-heading">Important Information</h3>
            <p>Helpful details to prepare for an admissions conversation.</p>
          </Reveal>
          <div className="admissions__info-grid">
            {importantInformation.map(({ title, description, Icon }, index) => (
              <Reveal className="admissions__info-item" delay={index * 0.05} key={title}>
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h4>{title}</h4>
                  <p>{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="admissions__demo-note">
            Demo information only: ages, documents, procedures and dates are
            illustrative and may not reflect actual school policies.
          </p>
        </div>
      </div>
    </section>
  )
}
