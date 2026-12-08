import { useEffect, useRef, useState } from 'react'
import { nav, brand } from '../data/site'

export default function Header({ route, onLanding, logoIn = true }) {
  const [glass, setGlass] = useState(false)
  const [overPhoto, setOverPhoto] = useState(onLanding)
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState({ x: '100%', y: '0%' })
  const btn = useRef(null)

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const y = window.scrollY
      setGlass(y > 12)
      setOverPhoto(onLanding && y < window.innerHeight - 70)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [onLanding, route])

  useEffect(() => setOpen(false), [route])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
    const key = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])

  const toggle = () => {
    const r = btn.current.getBoundingClientRect()
    setOrigin({ x: `${r.left + r.width / 2}px`, y: `${r.top + r.height / 2}px` })
    setOpen((o) => !o)
  }

  const current = (to) => (to === route ? 'page' : undefined)
  const cls = ['hdr', glass && 'glass', overPhoto && 'light'].filter(Boolean).join(' ')

  return (
    <>
      <header className={cls}>
        <a className="hdr-brand" href="#home" aria-label={`${brand.name}, home`}>
          <img className={`hdr-logo ${logoIn ? 'in' : ''}`} src={brand.logos.circle.src} width="42" height="42" alt="" />
          <span>{brand.name}</span>
        </a>
        <nav className="hdr-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.label} href={`#${n.to || 'home'}`} aria-current={current(n.to)}>{n.label}</a>
          ))}
        </nav>
        <button ref={btn} className="hdr-menu" type="button" aria-expanded={open} aria-controls="mobile-menu" onClick={toggle}>
          <span className="sr">Open menu</span>
          <span className="bars" aria-hidden="true"><i /><i /></span>
        </button>
      </header>
      <div
        id="mobile-menu"
        className={`mmenu ${open ? 'open' : ''}`}
        style={{ '--mx': origin.x, '--my': origin.y }}
        aria-hidden={!open}
        inert={open ? undefined : ''}
      >
        <button className="mmenu-close" type="button" onClick={() => setOpen(false)}>
          <span className="sr">Close menu</span>
          <span className="bars x" aria-hidden="true"><i /><i /></span>
        </button>
        <nav aria-label="Mobile">
          <ul>
            {nav.map((n, i) => (
              <li key={n.label} style={{ transitionDelay: open ? `${180 + i * 70}ms` : '0ms' }}>
                <a href={`#${n.to || 'home'}`} aria-current={current(n.to)} onClick={() => setOpen(false)}>{n.label}</a>
              </li>
            ))}
          </ul>
          <p className="hand mmenu-note">{brand.tagline}</p>
        </nav>
      </div>
    </>
  )
}
