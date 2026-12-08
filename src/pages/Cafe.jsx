import { cafe } from '../data/site'
import { mapUrl } from '../components/Sections'
import { useEffect, useState } from 'react'
import Landing from '../components/Landing'
import { Fade, Rise, SectionTitle, Button } from '../components/Reveal'

export default function Cafe() {
  const [go, setGo] = useState(false)
  useEffect(() => setGo(true), [])
  return (
    <>
      <Landing go={go} video={cafe.video} caption={cafe.name} subtitle={cafe.tagline} label={cafe.name} />
      <section className="sec">
        <div className="wrap">
          <SectionTitle label={cafe.label} title="Classic brews, gourmet plates" />
          <div className="story">
            <Fade>{cafe.intro}</Fade>
            <Fade className="muted">Open since {cafe.opened}.</Fade>
          </div>
        </div>
      </section>

      <section className="sec sec-line">
        <div className="wrap">
          <SectionTitle label="The menu" title="What we serve" />
          <div className="menu">
            {cafe.menu.map((g) => (
              <div className="menu-group" key={g.group}>
                <Rise as="h3" text={g.group} className="menu-title" />
                <ul className="served">
                  {g.items.map((it) => <Fade as="li" key={it}>{it}</Fade>)}
                </ul>
              </div>
            ))}
          </div>
          <Fade className="menu-note hand">{cafe.menuNote}</Fade>
        </div>
      </section>

      <section className="sec sec-line">
        <div className="wrap">
          <SectionTitle label="Find the cafe" title="Come over" />
          <div className="cafe-find">
            <Fade as="address">
              {cafe.address.map((l) => <span key={l}>{l}</span>)}
            </Fade>
            <Fade className="cafe-phone">
              <a href={`tel:${cafe.phone.tel}`}>{cafe.phone.display}</a>
            </Fade>
            <Fade as="div" className="center-row tight">
              <Button href={mapUrl(cafe.mapQuery)}>Open in Google Maps</Button>
            </Fade>
          </div>
        </div>
      </section>
    </>
  )
}
