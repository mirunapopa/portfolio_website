import { Link } from 'react-router-dom'
import content from '../lib/content.js'
import logoLetters from '../assets/logo-letters.png'
import Icon from './Icon.jsx'
import { analytics } from '../lib/analytics.js'

export default function Footer() {
  const { title, email, social, legal = [] } = content.contact
  const { name } = content.site

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-main">
          <h2 className="footer-title">{title}</h2>
          <div className="footer-links">
            <ul className="footer-contact">
              <li>
                <a href={`mailto:${email}`} onClick={() => analytics.emailClicked()}>
                  <Icon name="icons/mail" className="footer-icon" />
                  {email}
                </a>
              </li>
              {social && (
                <li>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => analytics.socialClicked({ network: social.label })}
                  >
                    <Icon name="icons/linkedin" className="footer-icon" label="LinkedIn" />
                    {social.label}
                  </a>
                </li>
              )}
            </ul>
            <div className="footer-legal">
              {legal.map((item) => (
                <Link key={item.label} to={item.url}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <img src={logoLetters} alt={`${name} logo`} className="footer-logo" loading="lazy" />
        </div>
      </div>
    </footer>
  )
}
