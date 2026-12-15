import { useEffect } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import Icon from '../components/Icon.jsx'
import ComingSoon from '../components/ComingSoon.jsx'
import content from '../lib/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import { analytics, bookingUrl } from '../lib/analytics.js'

const SITE_URL = 'https://mirunapopa.com'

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

function CtaButton({ location, className = '' }) {
  const { cta, ctaLink } = content['product-revenue-map']
  return (
    <a
      href={bookingUrl(ctaLink, { campaign: 'product-revenue-map', content: location })}
      target="_blank"
      rel="noreferrer"
      className={`btn btn-lg ${className}`}
      onClick={() => analytics.ctaClicked({ location: `prm-${location}` })}
    >
      {cta}
    </a>
  )
}

// Switches live in content/product-revenue-map.md: comingSoon shows the
// teaser instead of the offer; unlisted keeps the page out of search.
export default function ProductRevenueMap() {
  if (content['product-revenue-map'].comingSoon) return <ComingSoonPage />
  return <ProductRevenueMapPage />
}

function ComingSoonPage() {
  const { teaser } = content.approach
  const { name } = content.site
  usePageMeta({
    title: `${teaser.title} | ${name}`,
    description: teaser.body,
    path: '/product-revenue-map/',
  })
  return (
    <>
      <Header />
      <ComingSoon className="coming-soon-page" />
      <Footer />
    </>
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

function ProductRevenueMapPage() {
  useNoIndex(content['product-revenue-map'].unlisted)
  const {
    metaTitle, metaDescription, metaImage, hero, whyMe, problem, steps, deliverables, details, pricing,
    faq = [], closing,
  } =
    content['product-revenue-map']

  usePageMeta({
    title: metaTitle,
    description: metaDescription,
    path: '/product-revenue-map/',
    image: metaImage,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'The Product Revenue Map',
        description: metaDescription,
        url: `${SITE_URL}/product-revenue-map/`,
        provider: { '@type': 'Person', name: 'Miruna Popa', url: `${SITE_URL}/` },
        areaServed: 'Worldwide',
        offers: {
          '@type': 'Offer',
          price: pricing.price.replace(/[^\d]/g, ''),
          priceCurrency: 'EUR',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  })

  return (
    <>
      <Header />

      {/* 1. Top of the page */}
      <section data-track-section="hero" className="section section-light prm-hero">
        <div className="container">
          <SectionLabel>{hero.label}</SectionLabel>
          <Reveal as="h1" className="section-heading prm-hero-title">
            {hero.title}
          </Reveal>
          <Reveal as="div" delay={100} className="prm-hero-body">
            <p className="prm-lead">{hero.body}</p>
            <p className="prm-hero-note">{hero.note}</p>
            <div className="prm-hero-cta">
              <CtaButton location="hero" />
              <p className="prm-cta-note">{hero.ctaNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Why me: the proof right after the hero */}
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

      {/* 4. The problem */}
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

      {/* 5. How it works */}
      <section data-track-section="steps" className="section section-light work-together prm-steps">
        <div className="container">
          <SectionLabel>{steps.label}</SectionLabel>
          <Reveal as="h2" className="section-heading center">
            {steps.title}
          </Reveal>
          <ol className="steps-grid">
            {steps.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="step">
                <div className="step-graphic" aria-hidden="true">
                  <span className="step-number">{i + 1}</span>
                  <Icon name={`icons/${step.icon}`} className="step-icon" />
                </div>
                <h3 className="step-title">{step.title}</h3>
                <div className="step-body">
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. What you get: the map and the 90-day plan */}
      <section data-track-section="what-you-get" className="section section-light">
        <div className="container">
          <SectionLabel>{deliverables.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {deliverables.title}
          </Reveal>
          <div className="prm-two-col">
            {[deliverables.map, deliverables.plan].map((block, i) => (
              <Reveal as="div" key={block.title} delay={i * 100} className="prm-card prm-card-strong">
                <h3 className="prm-card-title">{block.title}</h3>
                <p className="prm-card-body">{block.body}</p>
                <ul className="prm-list">
                  {block.items.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Also included / what I need */}
      <section data-track-section="details" className="section section-light">
        <div className="container">
          <SectionLabel>{details.label}</SectionLabel>
          <div className="prm-two-col">
            <Reveal as="div" className="prm-card">
              <h2 className="prm-card-title">{details.getTitle}</h2>
              <ul className="prm-list">
                {details.get.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="div" delay={100} className="prm-card">
              <h2 className="prm-card-title">{details.needTitle}</h2>
              <ul className="prm-list">
                {details.need.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="prm-small prm-card-note">{details.needNote}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7b. Testimonials, right before the price */}
      <section data-track-section="testimonials" className="section section-accent zigzag-top testimonials">
        <div className="container">
          <div className="testimonials-grid">
            {whyMe.testimonials.map((item, i) => {
              const photo = imageFor(item.image)
              return (
                <Reveal as="figure" key={item.name} delay={i * 100} className="testimonial">
                  <blockquote className="testimonial-quote">{`“${item.quote}”`}</blockquote>
                  <figcaption className="testimonial-attribution">
                    <span className="testimonial-avatar" aria-hidden="true">
                      {photo ? (
                        <img src={photo} alt="" className="testimonial-avatar-photo" />
                      ) : (
                        item.name.charAt(0)
                      )}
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
          {whyMe.note && (
            <Reveal as="p" className="prm-testimonials-note">
              {whyMe.note}
            </Reveal>
          )}
        </div>
      </section>

      {/* 8. Price */}
      <section data-track-section="pricing" className="section section-accent zigzag-top services prm-pricing">
        <div className="container">
          <Reveal as="h2" className="section-heading center">
            {pricing.title}
          </Reveal>
          <div className="prm-price-row">
            <Reveal as="article" className="tier prm-price-card">
              <header className="tier-header">
                <p className="prm-price">{pricing.price}</p>
              </header>
              <ul className="tier-items">
                {pricing.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="div" delay={100} className="prm-promises">
              {pricing.promises.map((promise) => (
                <p key={promise.title}>
                  <strong>{promise.title}</strong> {promise.body}
                </p>
              ))}
              <p className="prm-promise-note">{pricing.note}</p>
              <CtaButton location="pricing" className="btn-accent-2" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9. Questions */}
      <section data-track-section="faq" className="section section-light prm-after-accent">
        <div className="container">
          <SectionLabel>FAQ</SectionLabel>
          <Reveal as="div" className="faq">
            {faq.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 10. Last call to action */}
      <section data-track-section="closing" className="section book-call-band prm-closing">
        <Reveal as="div" className="container book-call-band-inner">
          <p className="book-call-eyebrow">{closing.eyebrow}</p>
          <p className="book-call-text">{closing.text}</p>
          <CtaButton location="closing" className="book-call-band-btn" />
        </Reveal>
      </section>

      <Footer />
    </>
  )
}
