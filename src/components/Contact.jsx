import SectionTitle from './SectionTitle.jsx'
import ContactIcon from './ContactIcon.jsx'
import { contactMethods, socialLinks } from '../data/contacts.js'
import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-inner">
        <SectionTitle
          title="Contact"
          subtitle="Have a project or opportunity? Reach out anytime."
        />

        <div className="contact-grid">
          {contactMethods.map((method) => {
            const cardContent = (
              <>
                <span className="contact-icon">
                  <ContactIcon name={method.icon} />
                </span>
                <span className="contact-label">{method.label}</span>
                <span className="contact-value">{method.value}</span>
              </>
            )

            // No link (e.g. location): show a plain card
            if (method.link === '') {
              return (
                <div key={method.label} className="contact-card">
                  {cardContent}
                </div>
              )
            }

            // Web links open in a new tab; mailto: and tel: do not need to
            const opensNewTab = method.link.startsWith('http')

            return (
              <a
                key={method.label}
                href={method.link}
                className="contact-card"
                target={opensNewTab ? '_blank' : undefined}
                rel={opensNewTab ? 'noopener noreferrer' : undefined}
              >
                {cardContent}
              </a>
            )
          })}
        </div>

        <ul className="social-links">
          {socialLinks.map((social) => (
            <li key={social.label}>
              <a href={social.link} target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
