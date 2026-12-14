import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'

// Teaser shown in place of the Product Revenue Map while
// content/approach.md has comingSoon: true.
export default function ComingSoon({ className = '' }) {
  const { teaser } = content.approach
  return (
    <section id="approach" className={`section section-light coming-soon ${className}`}>
      <div className="container">
        <SectionLabel>{teaser.label}</SectionLabel>
        <Reveal as="div" className="coming-soon-inner">
          <h2 className="section-heading center">{teaser.title}</h2>
          <p className="approach-tagline coming-soon-body">{teaser.body}</p>
        </Reveal>
      </div>
    </section>
  )
}
