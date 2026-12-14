import Reveal from './Reveal.jsx'

// Small capitals label followed by a rule to the edge of the container,
// e.g. "MY APPROACH ————".
export default function SectionLabel({ children }) {
  if (!children) return null
  return (
    <Reveal as="p" className="section-label">
      {children}
    </Reveal>
  )
}
