import { useEffect, useState } from 'react'

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Hash router: #about, #outlets, #cafe, #contact. '' and #home are Home.
export function useHashRoute() {
  const read = () => {
    const h = decodeURIComponent(window.location.hash.replace(/^#\/?/, ''))
    return h === 'home' ? '' : h
  }
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => setRoute(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

// One IntersectionObserver for every [data-reveal] element on the page.
// A MutationObserver picks up elements added later (route change, tabs).
export function useRevealObserver() {
  useEffect(() => {
    const all = () => document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      const showAll = () => all().forEach((el) => el.classList.add('is-in'))
      showAll()
      const mo = new MutationObserver(showAll)
      mo.observe(document.body, { childList: true, subtree: true })
      return () => mo.disconnect()
    }
    const io = new IntersectionObserver(
      (entries) => {
        // Elements that arrive together fade in one after another.
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
          .forEach((e, i) => {
            e.target.style.setProperty('--sd', `${Math.min(i, 6) * 90}ms`)
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          })
      },
      { threshold: 0.05, rootMargin: '0px 0px 8% 0px' }
    )
    const scan = () => all().forEach((el) => io.observe(el))
    scan()
    let t
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(t)
      t = requestAnimationFrame(scan)
    })
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
