import { HeroHeader } from '../components/sections/HeroHeader'
import { Contact } from '../components/sections/Contact'

export default function ContactPage() {
  return (
    <div className="page-container">
      <HeroHeader
        subtitle="Get In Touch"
        title="Contact Us"
        description="We'd love to hear from you — whether you're exploring admissions or have a question about our programs"
        backgroundImage="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=2400&q=88"
        primaryCTA="Send a Message"
        primaryCTALink="#contact"
        secondaryCTA="Book a Visit"
        secondaryCTALink="/admissions#visit"
      />
      <Contact />
    </div>
  )
}
