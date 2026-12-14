import ReactMarkdown from 'react-markdown'
import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'
import Icon from './Icon.jsx'

export default function WorkTogether() {
  const { label, title, steps = [] } = content['work-together']

  return (
    <section className="section section-light work-together">
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <Reveal as="h2" className="section-heading center">
          {title}
        </Reveal>
        <ol className="steps-grid">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="step">
              <div className="step-graphic" aria-hidden="true">
                <span className="step-number">{i + 1}</span>
                <Icon name={`icons/${step.icon}`} className="step-icon" />
              </div>
              <h3 className="step-title">{step.title}</h3>
              <div className="step-body">
                <ReactMarkdown>{step.body}</ReactMarkdown>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
