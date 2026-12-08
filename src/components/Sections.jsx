// Sections shared by Home and their own pages.
import { about, outlets, cafe, why } from '../data/site'
import { Photo, Fade, Rise, SectionTitle, Button, VideoReveal } from './Reveal'
import Icon from './Icons'

export const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export function AboutBlock({ as = 'h2' }) {
  return (
    <>
      <SectionTitle as={as} label={about.label} title={about.title} />
      <div className="split">
        <Photo photo={about.photo} className="split-photo" />
        <div className="split-text">
          {about.paragraphs.map((p, i) => <Fade key={i}>{p}</Fade>)}
          <Fade as="div"><Button to={about.button.to}>{about.button.label}</Button></Fade>
        </div>
      </div>
    </>
  )
}

export function CafeBlock() {
  const t = cafe.homeTeaser
  return (
    <>
      <SectionTitle label={t.label} title={t.title} />
      <div className="split split-rev">
        <div className="split-text">
          <Fade className="hand tagline">{cafe.tagline}</Fade>
          {t.text.map((p, i) => <Fade key={i}>{p}</Fade>)}
          <Fade as="div"><Button to={t.button.to}>{t.button.label}</Button></Fade>
        </div>
        <VideoReveal video={cafe.video} className="split-video" />
      </div>
    </>
  )
}

export function OutletsBlock({ as = 'h2' }) {
  return (
    <>
      <SectionTitle as={as} label={outlets.label} title={outlets.title} />
      <div className="outlets">
        {outlets.list.map((o) => (
          <div className="outlet" key={o.name}>
            <Fade className="hand outlet-district">{o.district}</Fade>
            <Rise as="h3" text={o.name} />
            <Fade className="outlet-place">{o.name}, {o.district}, Kerala</Fade>
            <Fade>
              <a className="link" href={mapUrl(o.mapQuery)} target="_blank" rel="noreferrer">
                Open in Google Maps <span aria-hidden="true">↗</span>
              </a>
            </Fade>
          </div>
        ))}
      </div>
    </>
  )
}

export function WhyBlock() {
  return (
    <>
      <SectionTitle label={why.label} title={why.title} />
      <div className="why">
        {why.items.map((it) => (
          <div className="why-item" key={it.title}>
            <Fade as="div" className="why-icon"><Icon name={it.icon} /></Fade>
            <Rise as="h3" text={it.title} />
            <Fade className="why-text">{it.text}</Fade>
          </div>
        ))}
      </div>
    </>
  )
}
