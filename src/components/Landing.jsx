import { Fragment, useEffect, useRef, useState } from 'react'
import { home } from '../data/site'
import { reducedMotion } from '../hooks'

// Full-screen landing video with parallax written straight to the element
// in a requestAnimationFrame scroll handler (no React state per frame).
export default function Landing({ go, video: v0, caption: c0, subtitle: s0, label = 'Welcome' }) {
  const box = useRef(null)
  const cap = useRef(null)
  const vid = useRef(null)
  const [ready, setReady] = useState(false)
  const video = v0 || home.landing.video
  const caption = c0 || home.landing.caption
  const subtitle = s0 || home.landing.subtitle

  useEffect(() => {
    if (!go) return
    let a = requestAnimationFrame(() => { a = requestAnimationFrame(() => setReady(true)) })
    return () => cancelAnimationFrame(a)
  }, [go])

  useEffect(() => {
    const v = vid.current
    if (!v) return
    if (reducedMotion()) { v.pause(); return }
    v.muted = true
    const p = v.play()
    if (p && p.catch) p.catch(() => {})
  }, [])

  useEffect(() => {
    if (reducedMotion()) return
    let raf = 0
    const frame = () => {
      raf = 0
      const y = window.scrollY
      const h = window.innerHeight
      if (y > h * 1.2) return
      if (box.current) box.current.style.transform = `translate3d(0, ${(y * 0.3).toFixed(1)}px, 0)`
      if (cap.current) cap.current.style.opacity = String(Math.max(0, 1 - y / (h * 0.55)).toFixed(3))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(frame) }
    frame()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [])

  const words = caption.split(' ')
  return (
    <section className={`landing ${ready ? 'go' : ''}`} aria-label={label}>
      <div className="landing-box" ref={box}>
        <video ref={vid} src={video.src} poster={video.poster} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      </div>
      <div className="landing-shade" aria-hidden="true" />
      <div className="landing-cap" ref={cap}>
        <h1 className="cap-title" aria-label={caption}>
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className="cw" aria-hidden="true">
                <span className="cwi" style={{ transitionDelay: `${i * 90}ms` }}>{w}</span>
              </span>
              {i < words.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </h1>
        <p className="cap-sub">{subtitle}</p>
      </div>
    </section>
  )
}
