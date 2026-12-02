import { ArrowUpRight, BriefcaseBusiness, Camera, CirclePlay } from 'lucide-react'
import { contactInfo } from '../../data/contactInfo'

const footerLinkGroups = [
  {
    title: 'Quick Links',
    links: [
      ['Our School', '#our-school'],
      ['Academics', '#academics'],
      ['Student Life', '#student-life'],
      ['Campus', '#campus'],
      ['Admissions', '#admissions'],
      ['News & Events', '#news'],
      ['Contact', '#contact'],
    ],
  },
  {
    title: 'Useful Information',
    links: [
      ['Admissions Enquiry', '#contact-form'],
      ['Academic Programs', '#academics'],
      ['School Calendar', '#latest-updates'],
      ['Parent Information', '#admissions'],
    ],
  },
]

export function Footer() {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#top" aria-label="Horizon International School home">
            <span className="brand-mark" aria-hidden="true"><span>H</span></span>
            <span className="brand-name">Horizon<span>International School</span></span>
          </a>
          <p>Curious minds. Kind hearts.<br />A future without limits.</p>
          <div className="social-links" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram"><Camera size={17} /></a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a>
            <a href="https://www.youtube.com/" aria-label="YouTube"><CirclePlay size={18} /></a>
          </div>
        </div>
        {footerLinkGroups.map(({ title, links }) => (
          <div className="footer-column" key={title}>
            <h3>{title}</h3>
            {links.map(([label, href]) => <a href={href} key={label}>{label}<ArrowUpRight size={12} /></a>)}
          </div>
        ))}
        <div className="footer-contact">
          <h3>Come say hello</h3>
          <p className="footer-demo-note">Demo contact details</p>
          <p>{contactInfo.address}</p>
          <a href={`tel:${contactInfo.phoneLink}`}>{contactInfo.phone}</a>
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Horizon International School</span>
        <span>Learning today. Leading tomorrow.</span>
        <div className="footer-legal-links">
          <a href="#privacy-policy">Privacy Policy</a>
          <a href="#terms-and-conditions">Terms &amp; Conditions</a>
        </div>
      </div>
      <section
        className="footer-legal-notice"
        id="privacy-policy"
        aria-labelledby="privacy-policy-heading"
      >
        <h3 id="privacy-policy-heading">Privacy Policy · Demo Notice</h3>
        <p>
          This demo does not send or store contact form entries. Replace this
          notice with the school’s approved privacy policy before production.
        </p>
        <a href="#site-footer">Return to footer</a>
      </section>
      <section
        className="footer-legal-notice"
        id="terms-and-conditions"
        aria-labelledby="terms-heading"
      >
        <h3 id="terms-heading">Terms &amp; Conditions · Demo Notice</h3>
        <p>
          School information, event dates and contact details are illustrative.
          Replace this notice with approved terms before production.
        </p>
        <a href="#site-footer">Return to footer</a>
      </section>
    </footer>
  )
}
