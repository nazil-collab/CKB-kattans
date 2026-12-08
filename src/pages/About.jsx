import { about } from '../data/site'
import { Photo, Fade, SectionTitle, Button } from '../components/Reveal'

export default function About() {
  return (
    <section className="sec sec-top">
      <div className="wrap">
        <SectionTitle as="h1" label={about.label} title={about.title} />
        <Photo photo={about.pagePhoto} className="tall-photo" />
        <div className="story">
          {about.paragraphs.map((p, i) => <Fade key={i}>{p}</Fade>)}
        </div>
        <ol className="timeline">
          {about.timeline.map((t) => (
            <Fade as="li" key={t.year}>
              <span className="tl-year">{t.year}</span>
              <span className="tl-text">{t.text}</span>
            </Fade>
          ))}
        </ol>
        <Fade as="div" className="center-row"><Button to="cafe">Visit our cafe</Button></Fade>
      </div>
    </section>
  )
}
