import { useEffect } from 'react'

const SITE_URL = 'https://mirunapopa.com'

function setMetaContent(selector, content) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute('content', content)
}

const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`

// image: optional link-preview picture (a path in public/, e.g. '/og-x.jpg').
// Pages without one use the site-wide og-image.jpg.
export default function usePageMeta({ title, description, path = '/', jsonLd, image }) {
  useEffect(() => {
    const previousTitle = document.title
    const url = `${SITE_URL}${path}`

    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[property="og:url"]', url)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)
    const imageUrl = image ? `${SITE_URL}${image}` : DEFAULT_IMAGE
    setMetaContent('meta[property="og:image"]', imageUrl)
    setMetaContent('meta[name="twitter:image"]', imageUrl)

    const canonical = document.querySelector('link[rel="canonical"]')
    const previousCanonical = canonical?.getAttribute('href')
    if (canonical) canonical.setAttribute('href', url)

    let script
    if (jsonLd) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }

    return () => {
      document.title = previousTitle
      if (canonical && previousCanonical) canonical.setAttribute('href', previousCanonical)
      script?.remove()
      setMetaContent('meta[property="og:image"]', DEFAULT_IMAGE)
      setMetaContent('meta[name="twitter:image"]', DEFAULT_IMAGE)
    }
  }, [title, description, path, jsonLd, image])
}
