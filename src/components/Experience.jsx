import ReactMarkdown from 'react-markdown'
import content from '../lib/content.js'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const LOGOS = {
  Bolt: 'bolt',
  'Delivery Hero': 'delivery-hero',
  King: 'king',
  EyeEm: 'eyeem',
}

// Company logos plus the closing line. The per-company descriptions in
// content/experience.md aren't shown in this design.
export default function Experience() {
  const { items = [], footer } = content.experience

  return (
    <section className="section section-light experience">
      <div className="container">
        <ul className="experience-logos">
          {items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 80} className={`experience-logo experience-logo-${LOGOS[item.name]}`}>
              <Icon name={`logos/${LOGOS[item.name]}`} label={item.name} />
            </Reveal>
          ))}
        </ul>
        <Reveal as="div" className="experience-footer">
          <ReactMarkdown>{footer}</ReactMarkdown>
        </Reveal>
      </div>
    </section>
  )
}
