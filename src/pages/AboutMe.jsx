import ReactMarkdown from 'react-markdown'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionLabel from '../components/SectionLabel.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Faq from '../components/Faq.jsx'
import content from '../lib/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import aboutPhoto from '../assets/about-portrait.jpg'

function splitSections(body) {
  return body
    .split(/^# /m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [heading, ...rest] = chunk.split('\n')
      return { heading: heading.trim(), body: rest.join('\n').trim() }
    })
}

const SITE_URL = 'https://mirunapopa.com'

export default function AboutMe() {
  const { title, metaTitle, metaDescription, body } = content['about-me']
  const [story, ...moreSections] = splitSections(body)
  const { faq = [] } = content.services
  const { items: testimonials = [] } = content.testimonials
  const { name } = content.site
  usePageMeta({
    title: metaTitle,
    description: metaDescription,
    path: '/about/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: {
          '@type': 'Person',
          name: 'Miruna Popa',
          url: `${SITE_URL}/`,
          jobTitle: 'Fractional Product Analytics Consultant',
          description: title,
          knowsAbout: [
            'Product Analytics',
            'A/B Testing',
            'Experimentation',
            'Root Cause Analysis',
            'Data Tracking',
            'Product Metrics',
            'Data Pipelines',
          ],
          review: testimonials.map((t) => ({
            '@type': 'Review',
            reviewBody: t.quote,
            author: { '@type': 'Person', name: t.name },
            itemReviewed: {
              '@type': 'Service',
              name: 'Fractional Product Analytics',
              provider: { '@type': 'Person', name: 'Miruna Popa' },
            },
          })),
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  })

  return (
    <>
      <Header />

      <section className="section section-light about-hero">
        <div className="container">
          <Reveal as="h1" className="section-heading about-title">
            {title}
          </Reveal>
        </div>
      </section>

      {story && (
        <section className="section section-light about-story-section">
          <div className="container">
            <SectionLabel>{story.heading}</SectionLabel>
            <div className="about-story">
              <Reveal as="div" className="section-body about-story-text">
                <ReactMarkdown>{story.body}</ReactMarkdown>
              </Reveal>
              <Reveal as="div" delay={100} className="about-story-photo">
                <img src={aboutPhoto} alt={`Photo of ${name}`} loading="lazy" />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {moreSections.map((section) => (
        <section className="section section-light" key={section.heading}>
          <div className="container">
            <SectionLabel>{section.heading}</SectionLabel>
            <Reveal as="div" className="section-body about-story-text">
              <ReactMarkdown>{section.body}</ReactMarkdown>
            </Reveal>
          </div>
        </section>
      ))}

      <Testimonials />

      <Faq />

      <Footer />
    </>
  )
}
