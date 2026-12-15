import ReactMarkdown from 'react-markdown'
import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { analytics, bookingUrl } from '../lib/analytics.js'

// The add-ons and the 12-week timeline in content/services.md aren't shown
// in this design; the FAQ lives on the About page (Faq.jsx).
export default function Services() {
  const { title, location, cta, ctaLink, tiers = [], body } = content.services

  return (
    <section id="services" className="section section-accent zigzag-top services">
      <div className="container">
        <Reveal as="div" className="services-intro">
          <h2 className="section-heading center">{title}</h2>
          <div className="section-body">
            <ReactMarkdown>{body}</ReactMarkdown>
            {location && <ReactMarkdown>{location}</ReactMarkdown>}
          </div>
          <a
            href={bookingUrl(ctaLink, { campaign: 'home', content: 'services' })}
            target="_blank"
            rel="noreferrer"
            className="btn btn-lg btn-accent-2"
            onClick={() => analytics.ctaClicked({ location: 'services' })}
          >
            {cta}
          </a>
        </Reveal>
        <div className="tiers">
          {tiers.map((tier, i) => (
            <Reveal as="article" key={tier.title} delay={i * 100} className="tier">
              <header className="tier-header">
                <div>
                  <h3 className="tier-title">{tier.title}</h3>
                  {tier.details?.map((line) => (
                    <p className="tier-detail" key={line}>
                      {line}
                    </p>
                  ))}
                </div>
                {tier.size && (
                  <p className="tier-size">
                    <Icon name="icons/team" className="tier-size-icon" />
                    <span>
                      <span className="visually-hidden">Team size: </span>
                      {tier.size}
                    </span>
                  </p>
                )}
              </header>
              {tier.items && (
                <ul className="tier-items">
                  {tier.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
