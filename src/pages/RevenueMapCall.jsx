import { useEffect } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import Icon from '../components/Icon.jsx'
import content from '../lib/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import { analytics, bookingUrl } from '../lib/analytics.js'

// The Revenue Map Call: the Action Plan Call page. Built from the Product
// Revenue Map page and reuses its prm-* styles. Text lives in
// content/revenue-map-call.md.

const SITE_URL = 'https://mirunapopa.com'
const PATH = '/revenue-map-call/'

const LOGOS = {
  Bolt: 'bolt',
  'Delivery Hero': 'delivery-hero',
  King: 'king',
  EyeEm: 'eyeem',
}

const images = import.meta.glob('../assets/testimonials/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

function imageFor(name) {
  if (!name) return null
  const match = Object.entries(images).find(([path]) => path.endsWith(`/${name}`))
  return match ? match[1] : null
}

// One booking link for the whole page.
function BookButton({ location, className = '' }) {
  const { cta, ctaLink } = content['revenue-map-call']
  return (
    <a
      href={bookingUrl(ctaLink, { campaign: 'revenue-map-call', content: location })}
      target="_blank"
      rel="noreferrer"
      className={`btn btn-lg ${className}`}
      onClick={() => analytics.ctaClicked({ location: `rmc-${location}` })}
    >
      {cta}
    </a>
  )
}

// Adds <meta name="robots" content="noindex"> while the page is mounted.
// Prerendering captures it, so the static HTML carries it too.
function useNoIndex(enabled) {
  useEffect(() => {
    if (!enabled) return undefined
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [enabled])
}

export default function RevenueMapCall() {
  const page = content['revenue-map-call']
  const { metaTitle, metaDescription, metaImage, hero, whyMe, problem, leaveWith, fit, testimonials, booking } =
    page
  useNoIndex(page.unlisted)

  usePageMeta({
    title: metaTitle,
    description: metaDescription,
    path: PATH,
    image: metaImage,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'The Revenue Map Call',
        description: metaDescription,
        url: `${SITE_URL}${PATH}`,
        provider: { '@type': 'Person', name: 'Miruna Popa', url: `${SITE_URL}/` },
        areaServed: 'Worldwide',
      },
    ],
  })

  return (
    <>
      <Header hideCta />

      {/* 1. Top of the page */}
      <section data-track-section="hero" className="section section-light prm-hero">
        <div className="container">
          <SectionLabel>{hero.label}</SectionLabel>
          <Reveal as="h1" className="section-heading prm-hero-title">
            {hero.title}
          </Reveal>
          <Reveal as="div" delay={100} className="prm-hero-body">
            <p className="prm-lead">{hero.body}</p>
            <div className="prm-hero-cta">
              <BookButton location="hero" />
              <p className="prm-cta-note">{hero.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. The proof */}
      <section data-track-section="proof" className="section section-light">
        <div className="container">
          <SectionLabel>{whyMe.label}</SectionLabel>
          <Reveal as="div" className="prm-narrow">
            <h2 className="section-heading">{whyMe.title}</h2>
            <p className="prm-lead">{whyMe.body}</p>
            <ul className="prm-list prm-proof">
              {whyMe.proof.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </Reveal>
          <ul className="experience-logos prm-logos">
            {whyMe.logos.map((name, i) => (
              <Reveal as="li" key={name} delay={i * 80} className={`experience-logo experience-logo-${LOGOS[name]}`}>
                <Icon name={`logos/${LOGOS[name]}`} label={name} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. The problem */}
      <section data-track-section="problem" className="section section-light">
        <div className="container">
          <SectionLabel>{problem.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {problem.title}
          </Reveal>
          <div className="prm-three-col">
            {problem.items.map((item, i) => (
              <Reveal as="div" key={item.title} delay={i * 100} className="prm-card">
                <h3 className="prm-card-title">{item.title}</h3>
                <p className="prm-card-body">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What they leave the call with */}
      <section data-track-section="leave-with" className="section section-light">
        <div className="container">
          <SectionLabel>{leaveWith.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {leaveWith.title}
          </Reveal>
          <Reveal as="p" className="prm-lead rmc-intro">
            {leaveWith.intro}
          </Reveal>
          <ol className="prm-three-col rmc-leave">
            {leaveWith.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 100} className="prm-card prm-card-strong">
                <span className="rmc-number" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="prm-card-title">{item.title}</h3>
                <p className="prm-card-body">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Who it's for */}
      <section data-track-section="fit" className="section section-light rmc-fit-section">
        <div className="container">
          <SectionLabel>{fit.label}</SectionLabel>
          <Reveal as="p" className="rmc-fit">
            {fit.text}
          </Reveal>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section data-track-section="testimonials" className="section section-accent zigzag-top testimonials">
        <div className="container">
          <div className="testimonials-grid">
            {testimonials.map((item, i) => {
              const photo = imageFor(item.image)
              return (
                <Reveal as="figure" key={item.name} delay={i * 100} className="testimonial">
                  <blockquote className="testimonial-quote">{`“${item.quote}”`}</blockquote>
                  <figcaption className="testimonial-attribution">
                    <span className="testimonial-avatar" aria-hidden="true">
                      {photo ? <img src={photo} alt="" className="testimonial-avatar-photo" /> : item.name.charAt(0)}
                    </span>
                    <span className="testimonial-person">
                      <span className="testimonial-name">{item.name}</span>
                      <span className="testimonial-role">{item.role}</span>
                    </span>
                  </figcaption>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 7. Price and the booking link */}
      <section data-track-section="booking" className="section section-accent services rmc-booking">
        <div className="container">
          <Reveal as="h2" className="section-heading center">
            {booking.title}
          </Reveal>
          <Reveal as="article" className="tier prm-price-card rmc-price-card">
            <p className="rmc-price">
              <s className="rmc-was">{booking.was}</s> <span className="prm-price">{booking.price}</span>
            </p>
            <p className="rmc-price-line">{booking.line}</p>
            {booking.private && <p className="rmc-price-private">{booking.private}</p>}
            <p className="rmc-price-body">{booking.body}</p>
            <BookButton location="booking" className="btn-accent-2" />
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
