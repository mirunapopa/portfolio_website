import ReactMarkdown from 'react-markdown'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import Icon from '../components/Icon.jsx'
import ComingSoon from '../components/ComingSoon.jsx'
import content from '../lib/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import { analytics } from '../lib/analytics.js'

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

// The markdown body holds the longer prose, split by "# Heading".
function sectionsByHeading(body = '') {
  const out = {}
  body
    .split(/^# /m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .forEach((chunk) => {
      const [heading, ...rest] = chunk.split('\n')
      out[heading.trim()] = rest.join('\n').trim()
    })
  return out
}

// Inline-only markdown (bold) for short strings such as table cells.
function Inline({ children }) {
  return <ReactMarkdown components={{ p: ({ children: c }) => <>{c}</> }}>{children}</ReactMarkdown>
}

function CtaButton({ location, className = '' }) {
  const { cta, ctaLink } = content['product-revenue-map']
  return (
    <a
      href={ctaLink}
      target="_blank"
      rel="noreferrer"
      className={`btn btn-lg ${className}`}
      onClick={() => analytics.ctaClicked({ location: `prm-${location}` })}
    >
      {cta}
    </a>
  )
}

// While content/approach.md has comingSoon: true, this page shows the
// teaser only. The offer below stays ready for when it's switched off.
export default function ProductRevenueMap() {
  if (content.approach.comingSoon) return <ComingSoonPage />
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

function ProductRevenueMapPage() {
  const page = content['product-revenue-map']
  const {
    metaTitle,
    metaDescription,
    hero,
    diagnosis,
    overview,
    inside,
    example,
    deliverables,
    process,
    pricing,
    honest,
    whyMe,
    fit,
    faq = [],
    closing,
    body,
  } = page
  const prose = sectionsByHeading(body)

  usePageMeta({
    title: metaTitle,
    description: metaDescription,
    path: '/product-revenue-map/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'The Product Revenue Map',
        description: metaDescription,
        url: `${SITE_URL}/product-revenue-map/`,
        provider: { '@type': 'Person', name: 'Miruna Popa', url: `${SITE_URL}/` },
        areaServed: 'Worldwide',
        offers: pricing.tiers.map((tier) => ({
          '@type': 'Offer',
          name: tier.title,
          price: tier.price.replace(/[^\d]/g, ''),
          priceCurrency: 'EUR',
        })),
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
      <section className="section section-light prm-hero">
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

      {/* 2. The diagnosis */}
      <section className="section section-light">
        <div className="container">
          <SectionLabel>{diagnosis.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {diagnosis.title}
          </Reveal>
          <Reveal as="p" className="prm-lead">
            {diagnosis.intro}
          </Reveal>
          <ul className="prm-checklist">
            {diagnosis.items.map((line, i) => (
              <Reveal as="li" key={line} delay={(i % 2) * 100}>
                {line}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. The map, in short */}
      <section className="section section-light approach">
        <div className="container">
          <SectionLabel>{overview.label}</SectionLabel>
          <div className="approach-grid">
            <Reveal as="div" className="approach-main">
              <h2 className="section-heading">{overview.title}</h2>
              <div className="section-body">
                <p>{overview.body}</p>
              </div>
            </Reveal>
            <Reveal as="div" delay={100} className="approach-aside">
              <ul className="approach-list">
                {overview.items.map((item) => (
                  <li key={item.title} className="approach-item">
                    <Icon name={`icons/${item.icon}`} className="approach-item-icon" />
                    <p>
                      <strong>{item.title}</strong> {item.body}
                    </p>
                  </li>
                ))}
              </ul>
              <CtaButton location="overview" className="approach-btn" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. What's inside */}
      <section className="section section-light work-together prm-steps">
        <div className="container">
          <SectionLabel>{inside.label}</SectionLabel>
          <Reveal as="h2" className="section-heading center">
            {inside.title}
          </Reveal>
          <ol className="steps-grid">
            {inside.items.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 100} className="step">
                <div className="step-graphic" aria-hidden="true">
                  <span className="step-number">{i + 1}</span>
                  <Icon name={`icons/${step.icon}`} className="step-icon" />
                </div>
                <p className="prm-when">{step.kicker}</p>
                <h3 className="step-title">{step.title}</h3>
                <div className="step-body">
                  <p>{step.body}</p>
                  <p className="prm-step-result">→ {step.result}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Example */}
      <section className="section section-light">
        <div className="container">
          <SectionLabel>{example.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {example.title}
          </Reveal>
          <Reveal as="div" delay={100}>
            <p className="prm-lead prm-example-intro">{example.intro}</p>
            <div className="prm-table-wrap">
              <table className="prm-table">
                <thead>
                  <tr>
                    {example.columns.map((col) => (
                      <th key={col} scope="col">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {example.rows.map((row, r) => (
                    <tr key={row[0]} className={r === 0 ? 'prm-row-highlight' : ''}>
                      {row.map((cell, c) => (
                        <td key={c} data-label={example.columns[c]}>
                          <span className="prm-cell">
                            <Inline>{cell}</Inline>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prm-punchline">{example.punchline}</p>
            <p className="prm-small">{example.note}</p>
          </Reveal>
        </div>
      </section>

      {/* 6. What you get */}
      <section className="section section-light">
        <div className="container">
          <SectionLabel>{deliverables.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {deliverables.title}
          </Reveal>
          <ul className="prm-deliverables">
            {deliverables.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 2) * 100} className="approach-item">
                <p>
                  <strong>{item.title}</strong> {item.body}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. How it works */}
      <section className="section section-light">
        <div className="container">
          <SectionLabel>{process.label}</SectionLabel>
          <Reveal as="h2" className="section-heading">
            {process.title}
          </Reveal>
          <Reveal as="div" className="prm-card prm-before">
            <h3 className="prm-card-title">{process.before.title}</h3>
            <div className="prm-two-col">
              <div>
                <p className="prm-when">You</p>
                <p>{process.before.you}</p>
              </div>
              <div>
                <p className="prm-when">Me</p>
                <p>{process.before.me}</p>
              </div>
            </div>
          </Reveal>
          <ol className="prm-timeline">
            {process.days.map((item, i) => (
              <Reveal as="li" key={item.when} delay={i * 100} className="prm-timeline-item">
                <p className="prm-when">{item.when}</p>
                <h3 className="step-title">{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal as="p" className="prm-small">
            {process.time}
          </Reveal>
        </div>
      </section>

      {/* 8. Price */}
      <section className="section section-accent zigzag-top services prm-pricing">
        <div className="container">
          <Reveal as="div" className="services-intro">
            <h2 className="section-heading center">{pricing.title}</h2>
            <div className="section-body">
              <p>{pricing.body}</p>
            </div>
          </Reveal>
          <div className="tiers prm-tiers">
            {pricing.tiers.map((tier, i) => (
              <Reveal as="article" key={tier.title} delay={i * 100} className="tier">
                <header className="tier-header">
                  <h3 className="tier-title">{tier.title}</h3>
                  <p className="prm-price">{tier.price}</p>
                </header>
                <ul className="tier-items">
                  {tier.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <Reveal as="div" className="prm-pricing-foot">
            <p>{pricing.note}</p>
            <CtaButton location="pricing" className="btn-accent-2" />
          </Reveal>
        </div>
      </section>

      {/* 9. The honest part */}
      <section className="section section-light prm-after-accent">
        <div className="container">
          <SectionLabel>{honest.label}</SectionLabel>
          <Reveal as="div" className="prm-narrow">
            <h2 className="section-heading">{honest.title}</h2>
            <div className="section-body">
              <ReactMarkdown>{prose['The honest part']}</ReactMarkdown>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Why me */}
      <section className="section section-light">
        <div className="container">
          <SectionLabel>{whyMe.label}</SectionLabel>
          <Reveal as="div" className="prm-narrow">
            <h2 className="section-heading">{whyMe.title}</h2>
            <div className="section-body">
              <p>{whyMe.body}</p>
            </div>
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

      <section className="section section-accent zigzag-top testimonials">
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
          <Reveal as="p" className="prm-testimonials-note">
            {whyMe.note}
          </Reveal>
        </div>
      </section>

      {/* 11. Is it for you? */}
      <section className="section section-light prm-after-accent">
        <div className="container">
          <SectionLabel>{fit.label}</SectionLabel>
          <div className="prm-two-col">
            <Reveal as="div" className="prm-card prm-card-strong">
              <h3 className="prm-card-title">{fit.yesTitle}</h3>
              <ul className="prm-list">
                {fit.yes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="div" delay={100} className="prm-card">
              <h3 className="prm-card-title">{fit.noTitle}</h3>
              <ul className="prm-list prm-list-no">
                {fit.no.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 12. Questions */}
      <section className="section section-light">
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

      {/* 13. Last call to action */}
      <section className="section book-call-band prm-closing">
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
