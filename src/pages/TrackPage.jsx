import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { trackBooking, trackByToken, SERVICE_OS_LINKS } from '../lib/serviceOs'
import { RacingIcon } from '../components/RacingMotifs'
import LibraryAd from '../components/LibraryAd'

/**
 * Track My Tech Live — Figma frame 03.
 *
 * Two doors, both backed by the real Service OS API:
 *  - a secure per-job tracking link (?t=<token> → GET /tracking/by-token/:token)
 *  - reference + phone lookup (GET /bookings/track/:reference?phone=)
 *
 * The live map appears ONLY when the API returns a technicianLocation
 * (the tech is en route and sharing GPS). ETAs are shown only when the
 * technician set one. Nothing here fabricates a pin, an ETA or a stage.
 */

const STAGE_SUBS = [
  'Request received by Top Speed',
  'Setter confirmed your window',
  'Matched + approved by dispatch',
  'ETA set by technician',
  '',
  '',
  'You approve before any repair',
  'Receipt, warranty + review link',
]

function ageText(ageSeconds) {
  if (ageSeconds == null) return ''
  if (ageSeconds < 90) return 'just now'
  if (ageSeconds < 3600) return `${Math.round(ageSeconds / 60)} min ago`
  return `${Math.round(ageSeconds / 3600)} hr ago`
}

export default function TrackPage() {
  const [params] = useSearchParams()
  const token = params.get('t') || ''
  const [reference, setReference] = useState((params.get('ref') || '').toUpperCase())
  const [phone, setPhone] = useState(params.get('phone') || '')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [updatedAt, setUpdatedAt] = useState(null)
  const aliveRef = useRef(true)

  useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
    }
  }, [])

  const load = useCallback(
    async (silent = false) => {
      if (!token && (!reference.trim() || !phone.trim())) return
      if (!silent) setLoading(true)
      try {
        const data = token
          ? await trackByToken(token)
          : await trackBooking(reference.trim(), phone.trim())
        if (!aliveRef.current) return
        setResult(data)
        setError('')
        setUpdatedAt(new Date())
      } catch (err) {
        if (!aliveRef.current) return
        if (!silent) {
          setResult(null)
          setError(err.message || 'We could not find that booking.')
        }
      } finally {
        if (aliveRef.current && !silent) setLoading(false)
      }
    },
    [token, reference, phone]
  )

  // Initial load: token links open straight into the live view; a
  // ref+phone pair (e.g. from the booking success screen) does too.
  useEffect(() => {
    if (token || (params.get('ref') && params.get('phone'))) load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // 30-second auto-refresh while a job is on screen.
  useEffect(() => {
    if (!result) return undefined
    const id = window.setInterval(() => load(true), 30000)
    return () => window.clearInterval(id)
  }, [result, load])

  const loc = result?.technicianLocation
  const hasLiveLoc = Boolean(loc && loc.lat != null && loc.lng != null)
  const mapsUrl = hasLiveLoc ? `https://www.google.com/maps?q=${loc.lat},${loc.lng}` : null
  const techName = result?.technician?.assigned ? result.technician.name : null
  const initials = techName
    ? techName.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : 'TS'

  const stageSub = (i) => {
    if (i === 3) {
      if (hasLiveLoc && !loc.stale) return 'GPS live — ETA set by technician'
      if (hasLiveLoc && loc.stale) return 'GPS paused — last pin shown'
      return 'ETA set by technician'
    }
    return STAGE_SUBS[i]
  }

  return (
    <div className="os-page">
      <div className="os-wrap">
        {/* Track poster carries the baked wrong phone (954-931-7997) in
            its bottom band (1200x1200: bottom 11.25%) — covered by the
            live band with the public number (PT-667). */}
        <figure className="ts-poster ts-poster-graphic ts-poster-slim ts-band-poster">
          <img src="/visuals/visual-track.jpg" alt="Track your Top Speed Appliance technician" />
          <span className="ts-call-band band-p1125" aria-hidden="true">CALL NOW · 844-460-7038</span>
        </figure>
        <div className="os-book-head">
          <span className="ts-track-light" aria-hidden="true"><RacingIcon name="stoplight" size={28} /></span>
          <div>
            <h1 className="os-h1" style={{ fontSize: 30 }}>
              {result ? result.stageLabel8 : 'Your technician, on the way — live.'}
            </h1>
            {result ? (
              <p className="os-track-meta" style={{ margin: 0 }}>
                Job {result.referenceCode || reference} &nbsp;•&nbsp; {result.appliance} &nbsp;•&nbsp;{' '}
                {result.city}
                {result.zip ? ` ${result.zip}` : ''}
                {result.preferredWindow ? ` &nbsp;•&nbsp; Window ${result.preferredWindow}` : ''}
              </p>
            ) : (
              <p className="os-sub">Eight live stages from request to repair completed.</p>
            )}
          </div>
          <span className="mono-tag os-mono" style={{ color: '#1280ff', fontSize: 12, paddingTop: 10 }}>
            TRACK MY TECH &nbsp;•&nbsp; SERVICE OS
          </span>
        </div>

        <p className="os-sub" style={{ fontSize: 13.5, marginTop: 14 }}>
          Booked here as a guest? <Link to="/account">Open this job in your app →</Link> — we email
          you a one-time sign-in link; no password needed.
        </p>

        {!token && (
          <div className="os-form-card os-lookup-card">
            <h2 className="os-form-title">Find your job</h2>
            <form
              className="os-lookup-form"
              onSubmit={(e) => {
                e.preventDefault()
                load()
              }}
            >
              <input
                className="os-input"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value.toUpperCase())}
                placeholder="Booking reference (TS-XXXXXX)"
                autoComplete="off"
                required
              />
              <input
                className="os-input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone on the booking"
                autoComplete="tel"
                required
              />
              <button className="os-btn os-btn-red" type="submit" disabled={loading}>
                {loading ? 'Checking…' : 'Track My Job'}
              </button>
            </form>
            <p className="os-sub" style={{ fontSize: 12.5, marginTop: 14 }}>
              Got a tracking link from your confirmation text or email? It opens this page already
              signed for your job — no phone number needed.
            </p>
          </div>
        )}

        <section style={{ marginTop: 28, maxWidth: 760 }}>
          <h2 className="os-h2" style={{ fontSize: 22 }}>From our door to yours</h2>
          <p className="os-sub" style={{ fontSize: 13.5 }}>
            When your technician sets out, this page follows the trip — the van on your street is
            the stage where the live map lights up.
          </p>
          <figure style={{ margin: '14px 0 0' }}>
            <img
              src="/visuals/scenario/track-van-street.webp"
              alt="Top Speed service van on the street, on the way to a repair"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 14, border: '1.5px solid #D8E2F2' }}
            />
          </figure>
        </section>

        {error && <div className="os-notice os-notice-error">{error}</div>}

        {result && (
          <>
            <div className="os-track-grid">
              <div>
                <div className="os-map-panel">
                  {hasLiveLoc && !loc.stale && (
                    <span className="os-pill os-pill-live os-map-status">● GPS Live — Tech sharing location</span>
                  )}
                  {hasLiveLoc && loc.stale && (
                    <span className="os-pill os-pill-design os-map-status">● GPS Paused — Last shared {ageText(loc.ageSeconds)}</span>
                  )}
                  {!hasLiveLoc && (
                    <span className="os-pill os-pill-soft os-map-status">GPS — Waiting for your tech</span>
                  )}
                  <div className="os-map-center">
                    {hasLiveLoc ? (
                      <>
                        <p className="big">
                          {loc.stale ? 'Last shared location' : 'Your technician is on the map'}
                        </p>
                        <p className="small">
                          {loc.stale
                            ? `Location updates paused — this pin is from ${ageText(loc.ageSeconds)}. It refreshes the moment your technician shares again.`
                            : `Live location shared ${ageText(loc.ageSeconds)}. This page refreshes every 30 seconds.`}
                        </p>
                        <a className="os-btn os-btn-blue" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                          See your technician on Google Maps
                        </a>
                      </>
                    ) : (
                      <>
                        <p className="big">
                          {result.stageIndex >= 4
                            ? 'Your technician has arrived'
                            : result.stageIndex === 3
                              ? 'En route — map lights up on share'
                              : 'The live map appears here'}
                        </p>
                        <p className="small">
                          {result.stageIndex === 3
                            ? 'Your technician is on the way. The live map appears the moment they share their location from the Tech App.'
                            : 'When your technician sets out and shares location from the Tech App, their live position shows up on this page.'}
                        </p>
                      </>
                    )}
                  </div>
                  <div className="os-map-foot">
                    <span className="os-map-chip">MAP: GOOGLE MAPS</span>
                  </div>
                </div>

                <div className="os-tech-card">
                  <div className="os-tech-avatar" aria-hidden="true">{initials}</div>
                  <div className="os-tech-info">
                    <h3>
                      {result.stageIndex >= 3
                        ? 'Your technician is on the way'
                        : techName
                          ? 'Your technician is assigned'
                          : 'Service Setters are on it'}
                    </h3>
                    <p>
                      {techName ? `${techName} • ` : ''}Assigned by Service Setters • Provider
                      network technician
                      <br />
                      Identity + vehicle details appear here once assigned.
                    </p>
                    <div className="os-tech-actions">
                      <a className="os-btn os-btn-navy" href="tel:+18444607038">Call</a>
                      <a className="os-btn os-btn-blue" href="sms:+18444607038">Message</a>
                      <a
                        className="os-btn os-btn-ghost"
                        href={SERVICE_OS_LINKS.speedy}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ask Speedy
                      </a>
                    </div>
                  </div>
                  {result.stageIndex === 3 && result.etaMinutes != null && (
                    <div className="os-eta-box">
                      <div className="num">{result.etaMinutes}</div>
                      <div className="unit">MIN ETA</div>
                      <div className="unit">SET BY TECH</div>
                    </div>
                  )}
                </div>

                <div className="os-secure-card">
                  <h3><svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7"/><circle cx="12" cy="14.6" r="1.5" fill="#E8322E" stroke="none"/><path d="M12 16v1.6" stroke="#E8322E"/></svg> A private link for this job only</h3>
                  <p>
                    Your tracking link is issued per job and expires after completion. No phone
                    number as a password, no public guessing — the pattern ported from the Service
                    OS tracking starter, hardened for production.
                  </p>
                  <div className="os-chip-row">
                    <span className="os-pill os-pill-blue">Expiring token</span>
                    <span className="os-pill os-pill-blue">Audited access</span>
                    <span className="os-pill os-pill-blue">Customer-verified</span>
                  </div>
                </div>
              </div>

              <div>
                <div className="os-timeline-card">
                  <h2 className="os-timeline-title">REPAIR TIMELINE</h2>
                  <div className="os-tl">
                    {result.stageLabels.map((label, i) => {
                      const state = i < result.stageIndex ? 'done' : i === result.stageIndex ? 'now' : 'todo'
                      return (
                        <div key={label} className={`os-tl-row ${state}`}>
                          <span className="os-tl-dot">{state === 'done' ? <svg className="fxi" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12.8l5.2 5.2L20 6.8"/><circle cx="19" cy="17.5" r="1.15" fill="#E8322E" stroke="none"/></svg> : state === 'now' ? <svg className="fxi" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="5.5" fill="currentColor"/><circle cx="12" cy="12" r="9.5" stroke="#E8322E" strokeWidth="1.6" opacity=".65"/></svg> : ''}</span>
                          <div className="os-tl-text">
                            <div className="stage">{label}</div>
                            {stageSub(i) && <div className="sub">{stageSub(i)}</div>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  {updatedAt && (
                    <p className="os-mono" style={{ color: '#5d7188', fontSize: 11, marginTop: 16 }}>
                      UPDATED {updatedAt.toLocaleTimeString()} • AUTO-REFRESH 30S
                    </p>
                  )}
                </div>

                <div className="os-updates-card">
                  <h3>AUTOMATIC UPDATES</h3>
                  <p>Text + email at every stage change — en route, arrived, estimate ready, completed.</p>
                  <div className="os-chip-row">
                    <span className="os-pill os-pill-soft">Twilio SMS</span>
                    <span className="os-pill os-pill-soft">Resend Email</span>
                    <span className="os-pill os-pill-soft">In-App</span>
                  </div>
                  <p className="honest">If GPS is off or stale, the map says so — it never fakes a live pin.</p>
                </div>

                <figure className="os-updates-card" style={{ margin: 0 }}>
                  <img
                    src="/visuals/scenario/track-porch-wave.webp"
                    alt="Your technician arriving at the front door"
                    loading="lazy"
                    style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 12 }}
                  />
                  <figcaption style={{ marginTop: 10, fontSize: 13, color: '#5d7188' }}>
                    The arrival step — your technician at the door, tools in hand.
                  </figcaption>
                </figure>
              </div>
            </div>

            <p className="os-sub" style={{ paddingBottom: 50, fontSize: 13 }}>
              Need a hand? Call <a href="tel:+18444607038">(844) 460-7038</a> or{' '}
              <Link to="/service-request">book another repair</Link>.
            </p>
          </>
        )}

        {/* Ads Library stream (2026-11-24): the next IMAGE or TEXT ad
            from the Service OS Ads Library. Renders nothing when the
            library returns no ad. */}
        <LibraryAd slot="track" />
      </div>
    </div>
  )
}
