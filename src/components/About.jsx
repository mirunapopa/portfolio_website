import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'

export default function About() {
  const { label, title, body } = content.about

  return (
    <section id="about" className="section section-light about">
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <Reveal as="h2" className="section-heading center">
          {title}
        </Reveal>
        <Reveal as="p" delay={100} className="about-lead">
          {body}
        </Reveal>
      </div>
    </section>
  )
}
