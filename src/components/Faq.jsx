import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'

// Questions come from content/services.md (faq).
export default function Faq() {
  const { faq = [] } = content.services
  if (!faq.length) return null

  return (
    <section id="faq" className="section section-light faq-section">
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
  )
}
