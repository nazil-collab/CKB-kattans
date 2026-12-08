import { useState } from 'react'
import { contact, outlets } from '../data/site'
import { mapUrl } from '../components/Sections'
import { Photo, Fade, Rise, SectionTitle, Button } from '../components/Reveal'


const rules = {
  name: (v) => (v.trim().length < 2 ? 'Please add your name.' : ''),
  email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Add an email like name@example.com so we can reply.' : ''),
  phone: (v) => (v.trim() && !/^\+?[\d\s-]{7,16}$/.test(v.trim()) ? 'Use digits only, for example +91 98765 43210.' : ''),
  message: (v) => (v.trim().length < 10 ? 'Tell us a little more, at least 10 characters.' : ''),
}

function Field({ id, label, optional, value, error, onChange, onBlur, textarea, type = 'text', autoComplete }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className={`field ${error ? 'bad' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span className="opt"> (optional)</span>}</label>
      <Tag
        id={id}
        name={id}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={onChange}
        onBlur={onBlur}
      />
      {error && <p className="err" id={`${id}-err`}>{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [vals, setVals] = useState({ name: '', email: '', phone: '', message: '' })
  const [errs, setErrs] = useState({})
  const [sent, setSent] = useState(false)

  const change = (k) => (e) => {
    const v = e.target.value
    setVals((s) => ({ ...s, [k]: v }))
    if (errs[k] && !rules[k](v)) setErrs((s) => ({ ...s, [k]: '' }))
  }
  const blur = (k) => () => setErrs((s) => ({ ...s, [k]: rules[k](vals[k]) }))

  const submit = (e) => {
    e.preventDefault()
    const next = Object.fromEntries(Object.keys(rules).map((k) => [k, rules[k](vals[k])]))
    setErrs(next)
    const first = Object.keys(next).find((k) => next[k])
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    // No backend yet: connect a form service here (see README).
    setSent(true)
  }

  return (
    <>
      <section className="sec sec-top">
        <div className="wrap">
          <SectionTitle as="h1" label={contact.label} title={contact.title} intro={contact.intro} />
          <div className={`outlets n${2 + (contact.instagram.length > 0) + !!contact.phone}`}>
            {outlets.list.map((o) => (
              <div className="outlet" key={o.name}>
                <Fade className="hand outlet-district">Visit us</Fade>
                <Rise as="h3" text={o.name} />
                <Fade className="outlet-place">{o.name}, {o.district}, Kerala</Fade>
                <Fade>
                  <a className="link" href={mapUrl(o.mapQuery)} target="_blank" rel="noreferrer">
                    Open in Google Maps <span aria-hidden="true">↗</span>
                  </a>
                </Fade>
              </div>
            ))}
            {contact.phone && (
              <div className="outlet">
                <Fade className="hand outlet-district">Call us</Fade>
                <Rise as="h3" text="Phone" />
                <Fade className="outlet-place">{contact.phone.note}</Fade>
                <Fade>
                  <a className="link" href={`tel:${contact.phone.tel}`}>{contact.phone.display}</a>
                </Fade>
              </div>
            )}
            {contact.instagram.map((ig) => (
              <div className="outlet" key={ig.handle}>
                <Fade className="hand outlet-district">Follow us</Fade>
                <Rise as="h3" text="Instagram" />
                <Fade className="outlet-place">{ig.handle}</Fade>
                <Fade>
                  <a className="link" href={ig.url} target="_blank" rel="noreferrer">
                    Open Instagram <span aria-hidden="true">↗</span>
                  </a>
                </Fade>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-line">
        <div className="wrap">
          <SectionTitle label="Write to us" title="Send a message" />
          <div className="split form-split">
            <Photo photo={contact.formPhoto} className="split-photo" />
            <div className="form-side">
              {sent ? (
                <div className="thanks" role="status">
                  <p className="hand label">Message received</p>
                  <h3>Thank you, {vals.name.trim().split(' ')[0]}</h3>
                  <p>We’ll write back to {vals.email.trim()}.</p>
                  <Button onClick={() => { setVals({ name: '', email: '', phone: '', message: '' }); setErrs({}); setSent(false) }}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form className="form" noValidate onSubmit={submit}>
                  <Field id="name" label="Name" autoComplete="name" value={vals.name} error={errs.name} onChange={change('name')} onBlur={blur('name')} />
                  <Field id="email" label="Email" type="email" autoComplete="email" value={vals.email} error={errs.email} onChange={change('email')} onBlur={blur('email')} />
                  <Field id="phone" label="Phone" optional type="tel" autoComplete="tel" value={vals.phone} error={errs.phone} onChange={change('phone')} onBlur={blur('phone')} />
                  <Field id="message" label="Message" textarea value={vals.message} error={errs.message} onChange={change('message')} onBlur={blur('message')} />
                  <Button type="submit">Send message</Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
