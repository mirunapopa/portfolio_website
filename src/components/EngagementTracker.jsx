import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { analytics } from '../lib/analytics.js'

// Classes every section shares; they say nothing about which section it is.
const GENERIC_CLASSES = new Set(['section', 'section-light', 'section-accent', 'zigzag-top', 'reveal', 'reveal-visible'])

const slug = (text = '') =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40)

// A readable name for a section: data-track-section wins, then the id,
// then its first specific class, then its heading.
function sectionName(el) {
  if (el.dataset.trackSection) return el.dataset.trackSection
  if (el.tagName === 'FOOTER') return 'footer'
  if (el.id) return el.id
  const cls = [...el.classList].find((c) => !GENERIC_CLASSES.has(c))
  if (cls) return cls
  const heading = el.querySelector('h1, h2, h3')
  return heading ? slug(heading.textContent) : 'section'
}

/**
 * On every page view: sends section_viewed once for each section that
 * really comes into view, scroll_depth_reached at 25/50/75/100%, and
 * faq_opened when someone opens a FAQ question.
 */
export default function EngagementTracker() {
  const { pathname } = useLocation()

  useEffect(() => {
    let observer
    let removeScroll = () => {}

    // Wait a frame so the new page is in the DOM.
    const frame = requestAnimationFrame(() => {
      const sections = [...document.querySelectorAll('section, footer.site-footer')].filter(
        (el) => !el.parentElement.closest('section'),
      )
      const seen = new Set()
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target
            if (seen.has(el) || !entry.isIntersecting) return
            // Counts as viewed when half the section is on screen, or it
            // fills at least 40% of the screen (for tall sections).
            const fillsScreen = entry.intersectionRect.height >= window.innerHeight * 0.4
            if (entry.intersectionRatio < 0.5 && !fillsScreen) return
            seen.add(el)
            analytics.sectionViewed({
              section: sectionName(el),
              sectionIndex: sections.indexOf(el) + 1,
              sectionCount: sections.length,
            })
          })
        },
        { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
      )
      sections.forEach((el) => observer.observe(el))

      const reached = new Set()
      const onScroll = () => {
        const doc = document.documentElement
        const scrollable = doc.scrollHeight - doc.clientHeight
        const pct = scrollable > 0 ? ((doc.scrollTop + 1) / scrollable) * 100 : 100
        ;[25, 50, 75, 100].forEach((mark) => {
          if (pct >= mark - 1 && !reached.has(mark)) {
            reached.add(mark)
            analytics.scrollDepthReached({ percent: mark })
          }
        })
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      removeScroll = () => window.removeEventListener('scroll', onScroll)
    })

    return () => {
      cancelAnimationFrame(frame)
      observer?.disconnect()
      removeScroll()
    }
  }, [pathname])

  // FAQ questions are <details> elements; toggle doesn't bubble, so listen
  // in the capture phase.
  useEffect(() => {
    const onToggle = (event) => {
      const el = event.target
      if (!(el instanceof HTMLDetailsElement) || !el.open || !el.classList.contains('faq-item')) return
      analytics.faqOpened({ question: el.querySelector('summary')?.textContent?.trim() })
    }
    document.addEventListener('toggle', onToggle, true)
    return () => document.removeEventListener('toggle', onToggle, true)
  }, [])

  return null
}
