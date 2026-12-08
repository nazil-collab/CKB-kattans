// Scroll-reveal building blocks. Each element carries data-reveal; one
// IntersectionObserver (see useRevealObserver) adds .is-in when it enters.
import { Fragment } from 'react'

export function Photo({ photo, delay = 0, caption, className = '' }) {
  return (
    <figure className={`photo ${className}`} data-reveal style={{ '--d': `${delay}ms` }}>
      <div className="photo-mask">
        <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="eager" decoding="async" />
      </div>
      {caption && <figcaption className="hand photo-cap fade" data-reveal>{caption}</figcaption>}
    </figure>
  )
}

export function Rise({ as: Tag = 'h2', text, className = '' }) {
  const words = text.split(' ')
  return (
    <Tag className={`rise ${className}`} data-reveal aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span className="wi" style={{ transitionDelay: `${i * 75}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}

export function Fade({ as: Tag = 'p', className = '', children, ...rest }) {
  return (
    <Tag className={`fade ${className}`} data-reveal {...rest}>{children}</Tag>
  )
}

export function SectionTitle({ label, title, as = 'h2', intro }) {
  return (
    <header className="stitle">
      {label && <Fade className="label hand">{label}</Fade>}
      <Rise as={as} text={title} />
      <span className="uline" data-reveal aria-hidden="true" />
      {intro && <Fade className="stitle-intro">{intro}</Fade>}
    </header>
  )
}

export function Button({ to, href, children, type, onClick, className = '' }) {
  const inner = (
    <>
      <span className="btn-t">{children}</span>
      <span className="btn-a" aria-hidden="true">→</span>
    </>
  )
  if (href) return <a className={`btn ${className}`} href={href} target="_blank" rel="noreferrer">{inner}</a>
  if (to !== undefined) return <a className={`btn ${className}`} href={`#${to || 'home'}`}>{inner}</a>
  return <button className={`btn ${className}`} type={type || 'button'} onClick={onClick}>{inner}</button>
}

// A muted looping video that reveals like a photo (no text on top of it).
export function VideoReveal({ video, className = '' }) {
  return (
    <figure className={`photo ${className}`} data-reveal>
      <div className="photo-mask">
        <video src={video.src} poster={video.poster} width={video.width} height={video.height} autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      </div>
    </figure>
  )
}
