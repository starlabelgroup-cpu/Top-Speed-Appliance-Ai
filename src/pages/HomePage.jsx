import React from 'react'
import { Link } from 'react-router-dom'
import { APPLIANCES, SERVICE_CITIES, SERVICE_OS_LINKS } from '../lib/serviceOs'
import { SpeedyCard } from '../components/SpeedyPanel'
import MobileStickyBar from '../components/MobileStickyBar'
import SocialStreamBlock from '../components/SocialStreamBlock'
import LibraryAd from '../components/LibraryAd'
import { FleetStrip, RacingIcon, Stoplight } from '../components/RacingMotifs'
import CommercialServices from '../components/CommercialServices'
import { TopsUpdatesSlot, FlyRotationSlot } from '../components/AdSlots'

/**
 * Homepage — Figma frame 01 "Desktop Homepage — .NET × Service OS"
 * (mobile: frame 06A). topspeedappliance.net as a front door of the
 * Top Speed Service OS: every booking lands in Book OS.
 */

const SERVICE_TILES = [
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 9.5h14" stroke="#E8322E"/><path d="M8 6.2v1M8 12.6v3.2" strokeWidth="2.2"/></svg>, label: 'Refrigerator', value: 'Refrigerator' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 12a2 2 0 1 1 2 2 4 4 0 1 1-4-4 6.2 6.2 0 1 1 6.2 6.2" stroke="#E8322E"/><circle cx="12" cy="12" r=".9" fill="#E8322E" stroke="none"/></svg>, label: 'Washer', value: 'Washer' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8.5 4L3.8 7l1.7 3.2 2-1v11h9v-11l2 1L20.2 7 15.5 4a3.5 3.5 0 0 1-7 0z"/><path d="M9.8 13.2h4.4" stroke="#E8322E"/></svg>, label: 'Dryer', value: 'Dryer' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3.5c.8 3-1.6 4.6-2.9 6.1C7.7 11.2 7 12.6 7 14.2A5 5 0 0 0 17 14.2c0-1.2-.5-2.3-1.1-3.3-.5 1-1.2 1.7-2.1 2.1.3-2.7-.4-6.4-1.8-9.5z"/><path d="M12 20.2a2.6 2.6 0 0 1-2.6-2.6c0-1 .5-1.8 1.1-2.5.5-.6 1-1.2 1.5-2 .5.8.9 1.4 1.4 2 .6.7 1.1 1.5 1.1 2.5A2.6 2.6 0 0 1 12 20.2z" stroke="#E8322E"/></svg>, label: 'Oven / Range', value: 'Oven/Range' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 3.5v6M4.2 3.5v3.4a2.3 2.3 0 0 0 4.6 0V3.5M6.5 9.5V20.5" transform="translate(.4 0)"/><path d="M17.2 3.5c1.8 1.4 2.6 3.8 2.6 6 0 2-1 3-2.6 3v8" stroke="#E8322E"/></svg>, label: 'Dishwasher', value: 'Dishwasher' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 3l-2 2.2M12 3l2 2.2M12 21l-2-2.2M12 21l2-2.2" stroke="#E8322E"/></svg>, label: 'Freezer / Ice Maker', value: 'Freezer/Ice Maker' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 20.5c-1.4-2.3 1.4-3.6 0-5.9M12 20.5c-1.4-2.3 1.4-3.6 0-5.9M17 20.5c-1.4-2.3 1.4-3.6 0-5.9" stroke="#E8322E"/><path d="M8.2 9.6c-1-1.8.8-2.8.4-4.6M12.4 9.6c-1-1.8.8-2.8.4-4.6M16.6 9.6c-1-1.8.8-2.8.4-4.6" opacity=".75"/></svg>, label: 'Microwave', value: 'Microwave' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 6.5h15M9.5 6V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2M6.5 6.5l1 13a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8l1-13"/><path d="M10 10.5v6M14 10.5v6" stroke="#E8322E"/></svg>, label: 'Garbage Disposal', value: 'Garbage Disposal' },
  { icon: <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.7 6.3a4.4 4.4 0 0 1 5.9-4L18 4.9l2.3 2.3 2.7-2.6a4.4 4.4 0 0 1-5.9 5.2L8 18.9a2 2 0 0 1-2.9 0l-1.2-1.2a2 2 0 0 1 0-2.9z" transform="translate(-1.2 .6) scale(.94)"/></svg>, label: 'Installation', value: 'Installation' },
]

const ECO_CARDS = [
  { name: 'Service OS', desc: 'Bookings, CRM, accounts', status: 'Live', href: SERVICE_OS_LINKS.home },
  { name: 'Speedy AI', desc: 'Chat, voice, photo diagnosis', status: 'Live', href: SERVICE_OS_LINKS.speedy },
  { name: 'Book OS', desc: 'Service Setters dispatch', status: 'Live', href: SERVICE_OS_LINKS.book },
  { name: 'Appliance Connect Pro', desc: 'Your garage + history — homeowners & property managers', status: 'Live', href: SERVICE_OS_LINKS.connectProApp },
  { name: 'Local OS', desc: 'Directory, reviews, ads', status: 'Live', href: SERVICE_OS_LINKS.local },
  { name: 'Media OS', desc: 'Super Fly Stream · Fly Video · PulseStream · Ad Server', status: 'Live', to: '/media-os' },
  { name: 'Appliance Connect', desc: 'Book, track and manage your repairs — customers', status: 'Live', href: SERVICE_OS_LINKS.connect },
  { name: 'Appliance Pro', desc: 'Commercial appliance service', status: 'Live', href: SERVICE_OS_LINKS.appliancePro },
  { name: 'PulseStream', desc: 'Live flyer streams', status: 'Live', href: SERVICE_OS_LINKS.pulseStream },
  { name: 'Super Fly Stream Network', desc: 'Super Fly Stream + partner ad systems', status: 'Live', to: '/super-fly-stream-network' },
  { name: 'Top Speed 360', desc: 'Videos, stories and live events', status: 'Live', href: SERVICE_OS_LINKS.topSpeed360 },
  { name: 'Speedy Video', desc: 'Repair videos with Speedy', status: 'Live', href: SERVICE_OS_LINKS.speedyVideo },
  { name: 'Appliance X', desc: 'Records, invoices and warranties', status: 'Live', href: SERVICE_OS_LINKS.applianceX },
  { name: 'Appliance Fix', desc: 'Repair help and guides', status: 'Live', href: SERVICE_OS_LINKS.applianceFix },
  { name: 'Get Apps', desc: 'Download the Top Speed apps', status: 'Live', href: SERVICE_OS_LINKS.getApps },
  { name: 'Appliance Express', desc: 'Shop appliances — sales, delivery, install', status: 'Live', href: SERVICE_OS_LINKS.applianceExpress },
  { name: 'Speed Home', desc: 'Home services, connected', status: 'Live', href: SERVICE_OS_LINKS.speedHome },
  { name: 'Cleanout Vents', desc: 'Dryer vent cleaning — vendor partner', status: 'Live', href: SERVICE_OS_LINKS.cleanoutVents },
  { name: 'Refer & Earn', desc: 'Refer friends, earn credits', status: 'Live', href: SERVICE_OS_LINKS.refer },
]

const SAMPLE_STAGES = [
  'Request received',
  'Appointment confirmed',
  'Technician assigned',
  'Technician en route',
  'Technician arrived',
  'Diagnosis',
  'Estimate approved',
  'Repair completed',
]

const PROMISES = [
  {
    kicker: '$99 DIAGNOSTIC',
    text: 'Residential service starts with a $99 diagnostic \u2014 approve the repair and the fee is credited toward the bill.',
  },
  {
    kicker: 'TRACK MY TECH',
    text: 'Every booking gets a secure tracking link with all eight live stages, from request received to repair completed.',
  },
  {
    kicker: 'ONE DISPATCH TEAM',
    text: 'Service Setters dispatch every job across 65 cities served in Broward, Palm Beach & Miami-Dade \u2014 with instant auto-matching in our twelve Broward matcher cities \u2014 and every completed repair is warranty-backed.',
  },
]

export default function HomePage() {
  return (
    <div className="os-page os-has-stickybar">
      {/* ---------- hero ---------- */}
      <section className="os-hero">
        <div className="os-hero-checker os-checker" aria-hidden="true" />
        <div className="os-wrap os-hero-inner">
          <div>
            <span className="ts-hero-stripes" aria-hidden="true"><RacingIcon name="stripes" size={26} /></span>
            <span className="os-pill os-hero-pill">● Service OS — Live</span>
            <h1 className="os-hero-title">
              Appliance Repair
              <br />
              Tips, Guides &amp;
              <br />
              Honest Advice.
            </h1>
            <p className="os-hero-copy">
              Professional home and commercial appliance service, powered by Speedy AI and the Top
              Speed Service OS — one booking, one dispatch team, live tracking from request to
              repair.
            </p>
            <div className="os-hero-ctas">
              <Link className="os-btn os-btn-red" to="/service-request">Book a Repair</Link>
              <a className="os-btn os-btn-navy" href="#meet-speedy">Ask Speedy AI</a>
            </div>
            <div className="os-hero-tiles">
              <Link className="os-hero-tile" to="/service-request">
                <span className="icon" aria-hidden="true">⌂</span>
                <span className="label">Home Repair</span>
              </Link>
              <Link className="os-hero-tile" to="/commercial-appliance-repair">
                <span className="icon" aria-hidden="true">▣</span>
                <span className="label">Commercial</span>
              </Link>
              <Link className="os-hero-tile" to="/service-areas">
                <span className="icon" aria-hidden="true">◎</span>
                <span className="label">Service Areas</span>
              </Link>
            </div>
            <ul className="os-hero-chips">
              <li>$99 residential diagnostic credited toward repair</li>
              <li>Warranty-backed repairs</li>
              <li>Residential &amp; Commercial</li>
            </ul>
            <div className="os-hero-links">
              <a className="sms" href="sms:+18444607038"><svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5.5A1.8 1.8 0 0 1 5.8 3.7h12.4A1.8 1.8 0 0 1 20 5.5v8.3a1.8 1.8 0 0 1-1.8 1.8H13l-4.6 3.9v-3.9H5.8A1.8 1.8 0 0 1 4 13.8z"/><path d="M7.6 9.3h.01M12 9.3h.01M16.4 9.3h.01" strokeWidth="2.6" stroke="#E8322E"/></svg> Text Us</a>
              <a className="wa" href="https://wa.me/19549317997?text=Hi%20Top%20Speed%20Appliance%2C%20I%20need%20appliance%20repair" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
          <div id="meet-speedy">
            <SpeedyCard />
          </div>
        </div>
      </section>
      <div className="os-red-strip" aria-hidden="true" />

      {/* ---------- speed fleet (the page's one fleet moment) ---------- */}
      <FleetStrip />

      {/* Ads Library stream (2026-11-24): the next IMAGE or TEXT ad
          from the Service OS Ads Library, rotating server-side.
          Renders nothing when the library returns no ad. */}
      <LibraryAd slot="home" />

      {/* Ad Updates leaderboard (2026-12-18 "Everything"): the
          flagship's top-of-page Ad Updates placement, once, filled by
          the real Ad Updates feed. */}
      <TopsUpdatesSlot placement="home" layout="leaderboard" style={{ maxWidth: 1060, margin: '14px auto', padding: '0 16px' }} />

      {/* Appliance Plus shopping snippet (APR-20261213-020) — in-flow
          homepage card, no overlay. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <a
            href="https://appliance-plus-app.vercel.app/?utm_source=topspeedappliance.net&utm_medium=snippet&utm_campaign=appliance-plus-shopping"
            target="_blank"
            rel="noopener noreferrer"
            data-appliance-plus-snippet="homepage"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, boxSizing: 'border-box', width: '100%', padding: '20px 22px', borderRadius: 18, background: '#0A0A0A', color: '#FFFFFF', textDecoration: 'none', border: '2px solid #E8232A' }}
          >
            <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, flex: 'none', borderRadius: 12, background: '#E8232A', color: '#FFFFFF', fontWeight: 900, fontSize: 26, lineHeight: 1 }}>+</span>
            <span style={{ flex: '1 1 220px', minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 800, fontSize: 20, lineHeight: 1.25 }}>Shop Appliances &amp; Parts — Appliance Plus</span>
              <span style={{ display: 'block', marginTop: 4, fontSize: 14.5, lineHeight: 1.45, color: '#E8E8E8' }}>Browse appliances and parts at the Appliance Plus store.</span>
            </span>
            <span style={{ flex: 'none', fontWeight: 800, fontSize: 15, color: '#FFFFFF', background: '#E8232A', borderRadius: 999, padding: '10px 18px' }}>Shop now →</span>
          </a>
        </div>
      </section>

      {/* LiveSphere snippet (APR-20261213-021) — in-flow homepage
          card beside Appliance Plus, no overlay. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <a
            href="https://livesphere-bay.vercel.app/?utm_source=topspeedappliance.net&utm_medium=snippet&utm_campaign=livesphere"
            target="_blank"
            rel="noopener noreferrer"
            data-livesphere-snippet="homepage"
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, boxSizing: 'border-box', width: '100%', padding: '20px 22px', borderRadius: 18, background: '#0A0A0A', color: '#FFFFFF', textDecoration: 'none', border: '2px solid #E8232A' }}
          >
            <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 46, height: 46, flex: 'none', borderRadius: 12, background: '#E8232A', color: '#FFFFFF', fontWeight: 900, fontSize: 26, lineHeight: 1 }}>◎</span>
            <span style={{ flex: '1 1 220px', minWidth: 0 }}>
              <span style={{ display: 'block', fontWeight: 800, fontSize: 20, lineHeight: 1.25 }}>LiveSphere</span>
              <span style={{ display: 'block', marginTop: 4, fontSize: 14.5, lineHeight: 1.45, color: '#E8E8E8' }}>Visit LiveSphere.</span>
            </span>
            <span style={{ flex: 'none', fontWeight: 800, fontSize: 15, color: '#FFFFFF', background: '#E8232A', borderRadius: 999, padding: '10px 18px' }}>Visit →</span>
          </a>
        </div>
      </section>

      {/* FlyStream rotation unit (Ramone directive 2026-12-18): the
          static "Fly Stream — Live Flyers" promo card that stood here
          (APR-20261213-023) is REMOVED on his order, and this position
          now carries a REAL FlyStream ad placement — the live FlyOS
          rotation unit, filled by rotation-embed.js from the real
          FlyStream feed. No static promo card, no sample ads; an empty
          feed leaves the unit dark. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <FlyRotationSlot />
        </div>
      </section>


      {/* ---------- what we repair ---------- */}
      <section className="os-section" id="services" style={{ paddingBottom: 30 }}>
        <div className="os-wrap">
          <p className="os-eyebrow"><span className="ts-eyebrow-icon" aria-hidden="true"><RacingIcon name="tools" size={18} /></span>What We Repair</p>
          <h2 className="os-h2">Nine services. 65 cities served. One dispatch team.</h2>
          <p className="os-sub" style={{ maxWidth: 760 }}>We serve 65 cities across Broward, Palm Beach &amp; Miami-Dade. In our twelve Broward matcher cities, bookings are auto-matched to a technician instantly; everywhere else, our Service Setters dispatch your job by hand.</p>
          <div className="os-services-grid">
            {SERVICE_TILES.map((s) => (
              <Link
                key={s.value}
                className="os-svc-card"
                to={`/service-request?appliance=${encodeURIComponent(s.value)}`}
              >
                <span className="icon" aria-hidden="true">{s.icon}</span>
                <span className="name">{s.label}</span>
                <span className="cta">Book in under a minute →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CommercialServices />

      {/* Ad Updates card (2026-12-18 "Everything"): the flagship's
          mid-page Ad Updates placement, once. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <TopsUpdatesSlot placement="home" layout="card" />
        </div>
      </section>
      {/* ---------- 2026 poster set ---------- */}
      <section className="os-section" style={{ paddingTop: 6 }}>
        <div className="os-wrap">
          <p className="os-eyebrow">From the field &nbsp;•&nbsp; The 2026 Poster Set</p>
          <h2 className="os-h2">Real repairs. One fast call — 844-460-7038.</h2>
          <div className="os-poster-grid">
              {/* The 960x1200 poster set carries the same baked wrong phone
                  (954-931-7997) in its bottom band (measured: bottom
                  13.0%) — covered by the live band with the public number,
                  same treatment as the cities creative below (PT-667). */}
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-fridge-not-cooling.webp" alt="Fridge Not Cooling? Emergency service available — call 844-460-7038" loading="lazy" />
                <span className="ts-call-band band-p130" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-same-day.webp" alt="Appliance Repair — Top Speed Appliance poster" loading="lazy" />
                <span className="ts-call-band band-p130" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-washer-dryer.webp" alt="Washer or Dryer Not Working? We fix it FAST — call 844-460-7038" loading="lazy" />
                <span className="ts-call-band band-p130" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-ask-speedy.webp" alt="Ask Speedy AI — book in about a minute, photo diagnosis and instant booking" loading="lazy" />
                <span className="ts-call-band band-p130" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
              {/* Cities creative: its baked call band carries the WRONG
                  phone (954-931-7997). Covered by the live .ts-call-band
                  overlay with the public number — same fix as CityPage
                  (PT-660), extended fleet-wide 2026-12-18. */}
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-cities.webp" alt="Serving 65 cities across South Florida — Top Speed Appliance — call 844-460-7038" loading="lazy" />
                <span className="ts-call-band" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
              {/* Diagnostic poster: no band — the wrong number sits in
                  gold type on the navy panel. The navy .ts-diag-cover
                  patch covers exactly the number (PT-667). */}
              <span className="ts-band-poster os-poster-cell">
                <img className="os-poster-img" src="/visuals/visual-diagnostic.webp" alt="$99 diagnostic, credited toward your repair — Top Speed Appliance" loading="lazy" />
                <span className="ts-diag-cover diag-webp" aria-hidden="true">CALL NOW · 844-460-7038</span>
              </span>
          </div>
        </div>
      </section>

      {/* ---------- brand lockup strip (directly below the poster grid) ---------- */}
      <section className="os-brand-strip" aria-label="Top Speed Appliance">
        <img className="os-brand-strip-img" src="/visuals/logo-lockup-b.webp" alt="Top Speed Appliance" loading="lazy" decoding="async" />
      </section>
      <div className="os-checker-sm" style={{ height: 20 }} aria-hidden="true" />

      {/* FlyStream rotation unit (2026-12-18 "Everything") — homepage
          placement 2 of 4, matching the flagship's homepage count. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <FlyRotationSlot />
        </div>
      </section>

      {/* ---------- need moment (scenario library, below the posters) ---------- */}
      <section className="os-section" style={{ paddingTop: 10 }}>
        <div className="os-wrap">
          <p className="os-eyebrow ts-eyebrow-light"><span className="ts-eyebrow-stoplight" aria-hidden="true"><Stoplight height={44} /></span>The Moment It Breaks</p>
          <h2 className="os-h2">Dinner is in the oven — and the oven just quit.</h2>
          <p className="os-sub" style={{ maxWidth: 720 }}>
            It never breaks on a quiet Tuesday. It breaks with a house full of people and a meal
            half cooked. That is the moment Top Speed is built for — book in under a minute and a
            Service Setter confirms your window by phone.
          </p>
          <figure style={{ margin: '18px auto 0', maxWidth: 980 }}>
            <img
              src="/visuals/scenario/need-oven-dead-dinner.webp"
              alt="The oven stops heating with dinner inside — time to book a repair"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
            />
          </figure>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 16, marginLeft: 'auto', marginRight: 'auto', maxWidth: 980 }}>
            <figure style={{ margin: 0 }}>
              <img
                src="/visuals/scenario/need-warm-fridge.webp"
                alt="A refrigerator standing warm with food inside — the moment to book a repair"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
              />
            </figure>
            <figure style={{ margin: 0 }}>
              <img
                src="/visuals/scenario/need-washer-leak.webp"
                alt="Water pooling under a leaking washing machine at home"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
              />
            </figure>
            <figure style={{ margin: 0 }}>
              <img
                src="/visuals/scenario/need-dryer-no-heat.webp"
                alt="A dryer full of damp clothes that will not heat"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
              />
            </figure>
            <figure style={{ margin: 0 }}>
              <img
                src="/visuals/scenario/need-freezer-thaw.webp"
                alt="A freezer thawing out, with frost melting and food at risk"
                loading="lazy"
                style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
              />
            </figure>
          </div>
          <p style={{ marginTop: 22 }}>
            <Link className="os-btn os-btn-red" to="/service-request">Book a Repair</Link>
          </p>
        </div>
      </section>

      {/* FlyStream rotation unit (2026-12-18 "Everything") — homepage
          placement 3 of 4. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <FlyRotationSlot />
        </div>
      </section>

      {/* ---------- ecosystem band ---------- */}
      <section className="os-eco">
        <div className="os-wrap">
          <p className="os-eco-brand">GET TOP SPEED.</p>
          <p style={{ margin: '2px 0 0', fontWeight: 700, fontSize: '17px', color: '#fff' }}>Service. Technology. Intelligence.</p>
          <p style={{ margin: '2px 0 10px', fontSize: '14.5px', color: '#b9cdf0' }}>Everything for appliances. Everything connected.</p>
          <h2 className="os-h2">One platform. Every door.</h2>
          <p className="os-sub">
            topspeedappliance.net is now a front door of the Service OS — every booking, call and
            click lands in the same CRM, dispatch queue and flywheel.
          </p>
          <div className="os-eco-grid">
            {ECO_CARDS.map((c) => {
              const inner = (
                <>
                  <span className="row">
                    <span className="name">{c.name}</span>
                    <span className={`os-pill ${c.status === 'Live' ? 'os-pill-live' : 'os-pill-design'}`}>
                      {c.status}
                    </span>
                  </span>
                  <span className="desc">{c.desc}</span>
                </>
              )
              return c.to ? (
                <Link key={c.name} className="os-eco-card" to={c.to}>{inner}</Link>
              ) : (
                <a key={c.name} className="os-eco-card" href={c.href} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- track my tech preview ---------- */}
      <section className="os-section">
        <div className="os-wrap os-track-grid">
          <div>
            <p className="os-eyebrow">Track My Tech</p>
            <h2 className="os-h2">Watch your repair move, stage by stage.</h2>
            <p className="os-sub" style={{ maxWidth: 720 }}>
              Secure tracking link per job. Eight live stages from request to repair completed —
              and a live map the moment your technician shares location.
            </p>
            <p style={{ marginTop: 26 }}>
              <Link className="os-btn os-btn-navy" to="/track">Track My Tech</Link>
            </p>
          </div>
          <div className="os-sample-card" aria-label="Sample tracking timeline">
            <div className="os-sample-head">
              <span className="job">JOB TS-XXXXXX &nbsp;•&nbsp; REFRIGERATOR</span>
              <span className="os-pill os-pill-design">ETA set by technician</span>
            </div>
            {SAMPLE_STAGES.map((s, i) => (
              <div key={s} className={`os-stage-row ${i < 4 ? 'done' : 'todo'}`}>
                <span className={`os-stage-dot ${i < 4 ? 'done' : ''}`} />
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- local os · reviews · directory ---------- */}
      <section className="os-section" style={{ paddingTop: 10 }}>
        <div className="os-wrap">
          <p className="os-eyebrow">Local OS &nbsp;•&nbsp; Reviews + Directory</p>
          <h2 className="os-h2 ts-laurel-title"><span className="ts-laurel" aria-hidden="true"><RacingIcon name="laurels" size={24} /></span>Our promise, on every job.<span className="ts-laurel ts-laurel-flip" aria-hidden="true"><RacingIcon name="laurels" size={24} /></span></h2>
          <div className="os-reviews-grid">
            {PROMISES.map((p) => (
              <div key={p.kicker} className="os-review-card">
                <span className="stars">{p.kicker}</span>
                <p className="quote">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="os-sub" style={{ marginTop: 20, fontSize: 13.5 }}>
            Reviews are earned job by job — every completed repair fires an automatic review
            request, routed to Google. See how it works in the{' '}
            <a href={SERVICE_OS_LINKS.localReviews} target="_blank" rel="noopener noreferrer">
              Local OS reviews engine
            </a>
            .
          </p>
          <div className="os-cities">
            {SERVICE_CITIES.map((city) => (
              <Link key={city} className="os-city-chip" to="/service-areas">{city}</Link>
            ))}
          </div>
          <p className="os-sub" style={{ marginTop: 24, fontSize: 13.5 }}>
            Find us in the <a href={SERVICE_OS_LINKS.local} target="_blank" rel="noopener noreferrer">Local OS directory</a>,
            see how <Link to="/reviews">customer reviews</Link> are earned, or put your business in front of
            Broward homeowners with <a href={SERVICE_OS_LINKS.ads} target="_blank" rel="noopener noreferrer">Local OS ads</a>.
            {' '}We service {APPLIANCES.length} appliance types across all twelve cities.
          </p>
        </div>
      </section>

      {/* FlyStream rotation unit (2026-12-18 "Everything") — homepage
          placement 4 of 4. */}
      <section className="os-section" style={{ paddingTop: 10, paddingBottom: 10 }}>
        <div className="os-wrap">
          <FlyRotationSlot />
        </div>
      </section>

      {/* Social + Ads streams (2026-11-23): the official Facebook
          Page's latest real posts and the Top Speed Ads stream,
          from the Service OS public streams. Renders nothing
          until a real post exists. */}
      <SocialStreamBlock />

      <MobileStickyBar />
    </div>
  )
}
