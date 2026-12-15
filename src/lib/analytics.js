import posthog from './posthog.js'

/**
 * Single place to define every analytics event this site sends.
 * Components call these functions instead of posthog.capture(...)
 * directly, so event names and properties stay consistent and are
 * easy to rename or extend from one file.
 *
 * Every event also carries page_name (a super property set on each
 * page view), so any event can be broken down by page in PostHog.
 * Nothing is sent until the visitor accepts cookies (see posthog.js).
 */

function track(event, properties) {
  // In development, log what would be sent, so tracking can be checked
  // without accepting cookies.
  if (import.meta.env.DEV) console.debug('[analytics]', event, properties)
  posthog.capture(event, properties)
}

export const analytics = {
  pageViewed({ pageName }) {
    posthog.register({ page_name: pageName })
    track('$pageview', { page_name: pageName })
  },

  ctaClicked({ location }) {
    track('cta_clicked', { location })
  },

  ctaBarShown({ location }) {
    track('cta_bar_shown', { location })
  },

  ctaBarDismissed({ location }) {
    track('cta_bar_dismissed', { location })
  },

  // A page section came into view (fired once per section per page view).
  // section_index / section_count give its position, so a funnel or a
  // breakdown shows how far down the page people get.
  sectionViewed({ section, sectionIndex, sectionCount }) {
    track('section_viewed', {
      section,
      section_index: sectionIndex,
      section_count: sectionCount,
      is_last_section: sectionIndex === sectionCount,
    })
  },

  // 25, 50, 75 and 100 percent of the page, once each per page view.
  scrollDepthReached({ percent }) {
    track('scroll_depth_reached', { percent })
  },

  faqOpened({ question }) {
    track('faq_opened', { question })
  },

  emailClicked() {
    track('email_clicked', { location: 'footer' })
  },

  socialClicked({ network }) {
    track('social_clicked', { network, location: 'footer' })
  },

  substackPostClicked({ title, location = 'writing-list' }) {
    track('substack_post_clicked', { title, location })
  },
}

/**
 * Adds UTM tags to Calendly links, so each booking in Calendly shows
 * which page and which button it came from (Calendly saves UTM
 * parameters with the booking). Other links are returned unchanged.
 */
export function bookingUrl(url, { campaign, content }) {
  if (!url || !url.includes('calendly.com')) return url
  const u = new URL(url)
  u.searchParams.set('utm_source', 'mirunapopa.com')
  u.searchParams.set('utm_medium', 'website')
  if (campaign) u.searchParams.set('utm_campaign', campaign)
  if (content) u.searchParams.set('utm_content', content)
  return u.toString()
}
