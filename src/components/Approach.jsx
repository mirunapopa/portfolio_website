import ReactMarkdown from 'react-markdown'
import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import SectionLabel from './SectionLabel.jsx'
import Icon from './Icon.jsx'
import ComingSoon from './ComingSoon.jsx'

export default function Approach() {
  const { comingSoon, label, title, body, tagline, listTitle, items = [], cta, ctaLink } = content.approach
  if (comingSoon) return <ComingSoon />

  return (
    <section id="approach" className="section section-light approach">
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <div className="approach-grid">
          <Reveal as="div" className="approach-main">
            <h2 className="section-heading">{title}</h2>
            <div className="section-body">
              <ReactMarkdown>{body}</ReactMarkdown>
            </div>
            {tagline && <p className="approach-tagline">{tagline}</p>}
          </Reveal>
          <Reveal as="div" delay={100} className="approach-aside">
            <h3 className="approach-list-title">{listTitle}</h3>
            <ul className="approach-list">
              {items.map((item) => (
                <li key={item.title} className="approach-item">
                  <Icon name={`icons/${item.icon}`} className="approach-item-icon" />
                  <p>
                    <strong>{item.title}</strong> {item.body}
                  </p>
                </li>
              ))}
            </ul>
            {cta && (
              <a href={ctaLink} className="btn btn-lg approach-btn">
                {cta}
              </a>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
