import content from '../lib/content.js'
import heroImg from '../assets/hero-portrait.webp'
import { analytics, bookingUrl } from '../lib/analytics.js'

export default function Hero() {
  const { greeting, cta, ctaLink, body } = content.hero
  const { name } = content.site

  return (
    <section id="top" data-track-section="hero" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="section-heading hero-heading">{greeting}</h1>
          <p className="hero-body">{body}</p>
          <a
            href={bookingUrl(ctaLink, { campaign: 'home', content: 'hero' })}
            target="_blank"
            rel="noreferrer"
            className="btn hero-btn"
            onClick={() => analytics.ctaClicked({ location: 'hero' })}
          >
            {cta}
          </a>
        </div>
        <div className="hero-visual">
          {/* Accent block drawn in CSS so it follows --color-accent. */}
          <div className="hero-shape" aria-hidden="true" />
          <img src={heroImg} alt={`Portrait of ${name}`} className="hero-photo" fetchpriority="high" />
        </div>
      </div>
    </section>
  )
}
