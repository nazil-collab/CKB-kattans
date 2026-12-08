import { useEffect, useRef, useState } from 'react'
import { brand } from '../data/site'

// Home-page intro, ~3.2s: the written logo fades in and pops, then the
// screen slides up. onLift fires as it starts to slide (the landing and
// the navbar logo start then); onDone when it is removed.
export default function Intro({ onLift, onDone }) {
  const [lift, setLift] = useState(false)
  const timers = useRef([])
  const lifted = useRef(false)

  const doLift = () => {
    if (lifted.current) return
    lifted.current = true
    setLift(true)
    onLift()
  }

  useEffect(() => {
    document.documentElement.classList.add('intro-on')
    timers.current.push(setTimeout(doLift, 2150))
    timers.current.push(setTimeout(onDone, 3200))
    return () => {
      timers.current.forEach(clearTimeout)
      document.documentElement.classList.remove('intro-on')
    }
  }, [])

  useEffect(() => {
    if (lift) document.documentElement.classList.remove('intro-on')
  }, [lift])

  const skip = () => {
    timers.current.forEach(clearTimeout)
    doLift()
    timers.current = [setTimeout(onDone, 1050)]
  }

  const w = brand.logos.wordmark
  return (
    <div className={`intro ${lift ? 'lift' : ''}`} role="presentation">
      <img className="intro-mark" src={w.src} width={w.width} height={w.height} alt={w.alt} />
      <button className="intro-skip" type="button" onClick={skip}>Skip intro</button>
    </div>
  )
}
