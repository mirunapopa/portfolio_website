import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import Approach from '../components/Approach.jsx'
import About from '../components/About.jsx'
import Experience from '../components/Experience.jsx'
import WorkTogether from '../components/WorkTogether.jsx'
import Services from '../components/Services.jsx'
import Footer from '../components/Footer.jsx'
import content from '../lib/content.js'
import usePageMeta from '../hooks/usePageMeta.js'

const SITE_URL = 'https://mirunapopa.com'

const plain = (text = '') => text.replace(/\*\*/g, '')

export default function Home() {
  const { name, tagline } = content.site
  const { body: servicesBody, tiers = [] } = content.services
  usePageMeta({
    title: `${name} — ${tagline}`,
    description: content.hero.body,
    path: '/',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Fractional Product Analytics',
        serviceType: 'Product Analytics Consulting',
        description: plain(servicesBody),
        url: `${SITE_URL}/#services`,
        provider: {
          '@type': 'Person',
          name: 'Miruna Popa',
          url: `${SITE_URL}/`,
        },
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Engagement options',
          itemListElement: tiers.map((tier) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `${tier.title} (team size ${tier.size})`,
              description: [...(tier.details ?? []), ...(tier.items ?? [])].join('. '),
            },
          })),
        },
      },
    ],
  })

  return (
    <>
      <Header />
      <Hero />
      <Approach />
      <About />
      <Experience />
      <WorkTogether />
      <Services />
      <Footer />
    </>
  )
}
