import { brand, outlets, contact } from '../data/site'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <a className="foot-brand" href="#home" aria-label={`${brand.name}, home`}>
          <img className="foot-logo" src={brand.logos.circle.src} width="96" height="96" alt="" />
        </a>
        <p className="foot-name">{brand.name}</p>
        <p className="hand foot-tag">{brand.tagline}</p>
        <div className="foot-contact">
          <a className="foot-ig" href={contact.instagramUrl} target="_blank" rel="noreferrer" aria-label={`${brand.name} on Instagram`}>
            <InstagramIcon />
          </a>
          {contact.phone && (
            <a className="foot-phone" href={`tel:${contact.phone.tel}`}>{contact.phone.display}</a>
          )}
        </div>
        <div className="foot-meta">
          <p>{outlets.list.map((o) => `${o.name}, ${o.district}`).join(' · ')}</p>
        </div>
        <p className="foot-copy">© {new Date().getFullYear()} {brand.name}</p>
      </div>
    </footer>
  )
}
