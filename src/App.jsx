import { useEffect, useLayoutEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Intro from './components/Intro'
import Home from './pages/Home'
import About from './pages/About'
import Outlets from './pages/Outlets'
import Cafe from './pages/Cafe'
import Contact from './pages/Contact'
import { useHashRoute, useRevealObserver, reducedMotion } from './hooks'

// The intro plays once per visit, and only if the visit starts on Home.
const firstRoute = window.location.hash.replace(/^#\/?/, '')
const introWanted = (firstRoute === '' || firstRoute === 'home') && !reducedMotion()

export default function App() {
  const route = useHashRoute()
  const [intro, setIntro] = useState(introWanted ? 'on' : 'off')
  useRevealObserver()

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (route !== '') setIntro('off')
  }, [route])

  useEffect(() => {
    const titles = { about: 'About', outlets: 'Outlets', cafe: 'C&K Cafe', contact: 'Contact' }
    const t = titles[route]
    document.title = t ? `${t} · CKB Kattans` : 'CKB Kattans · Love your food every day'
  }, [route])

  let page
  if (route === '') page = <Home landingGo={intro !== 'on'} />
  else if (route === 'about') page = <About />
  else if (route === 'outlets') page = <Outlets />
  else if (route === 'cafe') page = <Cafe />
  else if (route === 'contact') page = <Contact />
  else page = <NotFound />

  return (
    <>
      {intro !== 'off' && route === '' && (
        <Intro onLift={() => setIntro('lift')} onDone={() => setIntro('off')} />
      )}
      <Header route={route} onLanding={route === '' || route === 'cafe'} logoIn={intro !== 'on' || route !== ''} />
      <main className="page" key={route}>{page}</main>
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <section className="sec sec-top">
      <div className="wrap center">
        <h1>This page is not on the menu</h1>
        <p><a className="link" href="#home">Back to the home page →</a></p>
      </div>
    </section>
  )
}
