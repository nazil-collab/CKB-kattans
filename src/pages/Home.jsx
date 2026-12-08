import Landing from '../components/Landing'
import { AboutBlock, WhyBlock, CafeBlock, OutletsBlock } from '../components/Sections'

export default function Home({ landingGo }) {
  return (
    <>
      <Landing go={landingGo} />
      <section className="sec">
        <div className="wrap"><AboutBlock /></div>
      </section>
      <section className="sec sec-line">
        <div className="wrap"><WhyBlock /></div>
      </section>
      <section className="sec sec-line">
        <div className="wrap"><CafeBlock /></div>
      </section>
      <section className="sec sec-line">
        <div className="wrap"><OutletsBlock /></div>
      </section>
    </>
  )
}
