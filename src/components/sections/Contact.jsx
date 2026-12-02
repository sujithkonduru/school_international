import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { Reveal } from '../common/Reveal'
import { contactInfo } from '../../data/contactInfo'
import './Contact.css'

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function getDirectionsUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return null

  try {
    const url = new URL(value)
    const isGoogleMapsHost = [
      'maps.google.com',
      'maps.app.goo.gl',
      'google.com',
      'www.google.com',
    ].includes(url.hostname)
    const hasMapPath = url.hostname.includes('google.com')
      ? url.pathname.startsWith('/maps') || url.hostname === 'maps.google.com'
      : true

    return url.protocol === 'https:' && isGoogleMapsHost && hasMapPath
      ? url.href
      : null
  } catch {
    return null
  }
}

function validateForm(formData) {
  const errors = {}
  const requiredFields = {
    name: 'your name',
    email: 'your email address',
    phone: 'your phone number',
    subject: 'a subject',
    message: 'a message',
  }

  for (const [field, label] of Object.entries(requiredFields)) {
    if (!formData[field].trim()) {
      errors[field] = `Please enter ${label}.`
    }
  }

  if (formData.email.trim() && !emailPattern.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  return errors
}

export function Contact() {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const directionsUrl = getDirectionsUrl(contactInfo.directionsUrl)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => {
      if (!current[name]) return current
      const next = { ...current }
      delete next[name]
      return next
    })
    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setFormData(initialFormData)
    setSubmitted(true)
  }

  function getFieldAttributes(name) {
    return {
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
      onChange: handleChange,
      name,
      value: formData[name],
      required: true,
    }
  }

  function renderError(name) {
    return errors[name] ? (
      <span className="contact__error" id={`${name}-error`} role="alert">
        {errors[name]}
      </span>
    ) : null
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="content-width">
        <Reveal className="contact__intro">
          <span className="eyebrow">Get in touch</span>
          <h2 id="contact-heading">We'd Love to Hear From You</h2>
          <p>
            Whether you are exploring admissions, have questions about our programs,
            or simply want to learn more about Horizon, our team is here to help.
          </p>
        </Reveal>

        <div className="contact__layout">
          <div className="contact__information">
            <Reveal>
              <span className="contact__demo-label">Demo contact details</span>
              <h3>Contact Information</h3>
              <dl className="contact__details">
                <div className="contact__detail">
                  <MapPin size={19} aria-hidden="true" />
                  <div>
                    <dt>Address</dt>
                    <dd>{contactInfo.address}</dd>
                  </div>
                </div>
                <div className="contact__detail">
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <dt>Phone</dt>
                    <dd><a href={`tel:${contactInfo.phoneLink}`}>{contactInfo.phone}</a></dd>
                  </div>
                </div>
                <div className="contact__detail">
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <dt>Email</dt>
                    <dd><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></dd>
                  </div>
                </div>
                <div className="contact__detail">
                  <Clock size={18} aria-hidden="true" />
                  <div>
                    <dt>Office Hours</dt>
                    <dd>{contactInfo.officeHours}</dd>
                  </div>
                </div>
              </dl>
            </Reveal>

            <Reveal className="contact__location" delay={0.08}>
              <div className="contact__location-heading">
                <div>
                  <span className="eyebrow">Find us</span>
                  <h3>Campus Location</h3>
                </div>
                {directionsUrl && (
                  <a href={directionsUrl} target="_blank" rel="noreferrer">
                    Get Directions <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div
                className="contact__map"
                role="img"
                aria-label="Map placeholder for the demo school campus"
              >
                <div className="contact__map-marker">
                  <MapPin size={31} strokeWidth={1.5} aria-hidden="true" />
                  <span>School Campus</span>
                </div>
              </div>
              <p>{contactInfo.address}</p>
            </Reveal>
          </div>

          <Reveal className="contact__form-panel" delay={0.08}>
            <span className="eyebrow">Start a conversation</span>
            <h3>Send Us a Message</h3>
            <p className="contact__form-intro">
              Share your question and we’ll help you find the right information.
            </p>
            <form id="contact-form" noValidate onSubmit={handleSubmit}>
              <div className="contact__form-grid">
                <div className="contact__field">
                  <label htmlFor="contact-name">Parent / Visitor Name</label>
                  <input
                    autoComplete="name"
                    id="contact-name"
                    type="text"
                    {...getFieldAttributes('name')}
                  />
                  {renderError('name')}
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    autoComplete="email"
                    id="contact-email"
                    type="email"
                    {...getFieldAttributes('email')}
                  />
                  {renderError('email')}
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-phone">Phone Number</label>
                  <input
                    autoComplete="tel"
                    id="contact-phone"
                    type="tel"
                    {...getFieldAttributes('phone')}
                  />
                  {renderError('phone')}
                </div>
                <div className="contact__field">
                  <label htmlFor="contact-subject">Subject</label>
                  <select
                    id="contact-subject"
                    {...getFieldAttributes('subject')}
                  >
                    <option value="">Select a subject</option>
                    <option value="admissions">Admissions enquiry</option>
                    <option value="academics">Academic programs</option>
                    <option value="campus-visit">Campus visit</option>
                    <option value="general">General question</option>
                  </select>
                  {renderError('subject')}
                </div>
                <div className="contact__field contact__field--full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    {...getFieldAttributes('message')}
                  />
                  {renderError('message')}
                </div>
              </div>
              {submitted && (
                <p className="contact__success" role="status" aria-live="polite">
                  Thank you for trying our demo contact form. Your message has not been sent.
                </p>
              )}
              <button className="button button--gold contact__submit" type="submit">
                Submit Enquiry <ArrowRight size={16} aria-hidden="true" />
              </button>
              <p className="contact__form-note">
                Demo form only. No information is sent or stored.
              </p>
            </form>
          </Reveal>
        </div>

        <Reveal className="contact__cta">
          <div>
            <span className="eyebrow">Your next chapter</span>
            <h3>We Look Forward to Welcoming You</h3>
          </div>
          <a className="button button--gold" href="#admissions">
            Explore Admissions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
