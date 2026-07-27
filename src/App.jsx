import { useEffect, useState } from 'react'

const PHONE_DISPLAY = '(548) 788-1143'
const PHONE_TEL = 'tel:+15487881143'

const services = [
  {
    code: 'TOW-01',
    title: 'Emergency Towing',
    desc: 'Breakdowns, accidents, or a car that just won\u2019t start \u2014 we get to you fast, any hour of the day or night.',
  },
  {
    code: 'TOW-02',
    title: 'Flatbed Towing',
    desc: 'Low clearance, luxury, or all-wheel-drive vehicles moved safely with zero added wear on your drivetrain.',
  },
  {
    code: 'TOW-03',
    title: 'Battery Boost',
    desc: 'Dead battery in a parking lot or your driveway? A quick jump gets you back on the road in minutes.',
  },
  {
    code: 'TOW-04',
    title: 'Lockout Service',
    desc: 'Keys locked inside? Our techs open most vehicles without a scratch, no spare key required.',
  },
  {
    code: 'TOW-05',
    title: 'Tire Change',
    desc: 'Flat on the 401 or stuck on a side street \u2014 we swap it for your spare so you can get moving again.',
  },
  {
    code: 'TOW-06',
    title: 'Vehicle Recovery',
    desc: 'Stuck in a ditch, snowbank, or mud? Our winch trucks pull vehicles out safely without further damage.',
  },
]

const serviceArea = [
  'London', 'St. Thomas', 'Strathroy', 'Komoka', 'Middlesex County', 'Byron', 'Lambeth', 'Hyde Park',
]

const testimonials = [
  {
    quote: 'Called at 1am after a blowout on Wonderland. Truck showed up in twenty minutes flat. Genuinely relieved someone still picks up that late.',
    name: 'M. Reyes',
    context: 'Flat tire \u2014 Wonderland Rd',
  },
  {
    quote: 'Locked my keys in the car outside work. Was in and out in ten minutes, no damage to the door at all.',
    name: 'D. Patel',
    context: 'Lockout \u2014 Downtown London',
  },
  {
    quote: 'Slid into a snowbank on a side road in Strathroy. They didn\u2019t hesitate to drive out that far and got me out clean.',
    name: 'J. Carter',
    context: 'Recovery \u2014 Strathroy',
  },
]

function useDispatchClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

function DispatchStrip() {
  const time = useDispatchClock()
  const hh = String(time.getHours()).padStart(2, '0')
  const mm = String(time.getMinutes()).padStart(2, '0')
  const ss = String(time.getSeconds()).padStart(2, '0')
  return (
    <div className="dispatch-strip" role="status" aria-label="Live dispatch status">
      <span className="dispatch-dot" />
      <span className="dispatch-item">DISPATCH ONLINE</span>
      <span className="dispatch-sep">/</span>
      <span className="dispatch-item">{hh}:{mm}:{ss} LOCAL</span>
      <span className="dispatch-sep">/</span>
      <span className="dispatch-item">AVG RESPONSE 15\u201330 MIN</span>
      <span className="dispatch-sep">/</span>
      <span className="dispatch-item">LONDON, ON</span>
    </div>
  )
}

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo">
            <span className="logo-mark">AB</span>
            <span className="logo-text">
              AUTO BOSS
              <span className="logo-sub">TOWING SERVICE</span>
            </span>
          </a>
          <nav className="nav">
            <a href="#services">Services</a>
            <a href="#area">Coverage</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </nav>
          <a href={PHONE_TEL} className="btn btn-call header-call">
            <span className="btn-call-label">Call now</span>
            <span className="btn-call-number">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-stripes" aria-hidden="true" />
          <div className="container hero-inner">
            <p className="eyebrow">24/7 EMERGENCY TOWING &mdash; LONDON, ONTARIO</p>
            <h1>
              Stuck on the road<br />shouldn&rsquo;t cost you<br /><span className="highlight">the whole night.</span>
            </h1>
            <p className="hero-copy">
              Fast, fair-priced towing and roadside assistance across London, St. Thomas,
              Strathroy and Middlesex County. One call, a truck on the way.
            </p>
            <div className="hero-actions">
              <a href={PHONE_TEL} className="btn btn-primary">Call {PHONE_DISPLAY}</a>
              <a href="#services" className="btn btn-ghost">See services</a>
            </div>
            <DispatchStrip />
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <p className="eyebrow">WHAT WE HANDLE</p>
            <h2>Six calls we get every week</h2>
            <div className="services-grid">
              {services.map((s) => (
                <div className="service-card" key={s.code}>
                  <span className="service-code">{s.code}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="why">
          <div className="container why-inner">
            <div className="why-copy">
              <p className="eyebrow">WHY CALL AUTO BOSS</p>
              <h2>We show up, we&rsquo;re upfront about cost, and we don&rsquo;t leave until you&rsquo;re sorted.</h2>
              <p className="why-lead">
                No hidden fees quoted over the phone and changed on arrival. No guessing when
                the truck will show. Just a straight answer and a fast one.
              </p>
            </div>
            <div className="why-stats">
              <div className="stat">
                <span className="stat-num">15&ndash;30</span>
                <span className="stat-label">Minute average response time</span>
              </div>
              <div className="stat">
                <span className="stat-num">24/7</span>
                <span className="stat-label">Dispatch, every day of the year</span>
              </div>
              <div className="stat">
                <span className="stat-num">100%</span>
                <span className="stat-label">Upfront pricing, no surprises</span>
              </div>
            </div>
          </div>
        </section>

        <section id="area" className="area">
          <div className="container">
            <p className="eyebrow">SERVICE AREA</p>
            <h2>Covering London and the surrounding county</h2>
            <ul className="area-list">
              {serviceArea.map((place) => (
                <li key={place}>{place}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="reviews" className="reviews">
          <div className="container">
            <p className="eyebrow">FROM DRIVERS WE&rsquo;VE HELPED</p>
            <h2>Recent calls, real outcomes</h2>
            <div className="reviews-grid">
              {testimonials.map((t) => (
                <blockquote className="review-card" key={t.name}>
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <footer>
                    <span className="review-name">{t.name}</span>
                    <span className="review-context">{t.context}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="cta">
          <div className="container cta-inner">
            <h2>On the shoulder right now? Don&rsquo;t wait it out.</h2>
            <p>Call dispatch directly. We&rsquo;ll get your location and have a truck moving within minutes.</p>
            <a href={PHONE_TEL} className="btn btn-primary btn-large">Call {PHONE_DISPLAY}</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="logo-text footer-logo">
              AUTO BOSS
              <span className="logo-sub">TOWING SERVICE</span>
            </span>
            <p className="footer-copy">24/7 towing &amp; roadside assistance in London, Ontario and Middlesex County.</p>
          </div>
          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#area">Coverage</a>
            <a href="#reviews">Reviews</a>
            <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>&copy; {new Date().getFullYear()} Auto Boss Towing Service. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
