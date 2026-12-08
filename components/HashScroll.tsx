'use client'

import { useEffect } from 'react'

// When a page opens with a link target in the address (such as /#contact-form),
// jump to it again once the page has finished loading. Fonts and images can
// shift the layout after the browser's first jump, which leaves the visitor
// short of the form.
export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    const jump = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' })
    }

    const afterLoad = () => window.setTimeout(jump, 100)

    if (document.readyState === 'complete') {
      afterLoad()
    } else {
      window.addEventListener('load', afterLoad, { once: true })
    }
    document.fonts?.ready.then(afterLoad)

    return () => window.removeEventListener('load', afterLoad)
  }, [])

  return null
}
