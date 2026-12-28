import { useEffect, useMemo, useState } from 'react'
import { bookGuest, preferredWindowFor, SERVICE_CITIES } from '../lib/serviceOs'
import { BOOKING_CONFIG } from '../config/bookingConfig'

/**
 * Commercial Booking — the Top Speed commercial booking platform on
 * topspeedappliance.net. Businesses describe the job once; the request
 * lands in the Service OS setter queue (source FLAGSHIP_NET) with the
 * full commercial detail carried in the issue block, and a Service
 * Setter calls back with scheduling and a custom written quote.
 * Commercial work is never priced on this page — no diagnostic fee, no
 * flat rates; every job is quoted in writing first.
 */

const CATEGORIES = [
  { key: 'refrigeration', label: 'Commercial Refrigeration' },
  { key: 'walkin', label: 'Walk-in Cooler / Freezer' },
  { key: 'cooking', label: 'Commercial Cooking Equipment' },
  { key: 'ice', label: 'Ice Machines' },
  { key: 'dishwasher', label: 'Commercial Dishwasher' },
  { key: 'laundry', label: 'Commercial Laundry' },
  { key: 'other', label: 'Other Commercial Equipment' },
]

const BUSINESS_TYPES = [
  'Restaurant',
  'Hotel / Resort',
  'Laundromat',
  'Property Management',
  'Office / Facility',
  'Grocery / Market',
  'Other Business',
]

const URGENCY = [
  { key: 'standard', label: 'Standard — schedule my visit' },
  { key: 'priority', label: 'Priority — equipment down, losing product or customers' },
  { key: 'emergency', label: 'Emergency — my business is stopped until this is fixed' },
]

const PLAN_INTEREST = [
  { key: 'one-time', label: 'One-time repair' },
  { key: 'plan', label: 'Quote me a maintenance plan' },
  { key: 'both', label: 'Both — fix it now and quote a plan' },
]

const WINDOWS = ['8:00 AM - 10:00 AM', '10:00 AM - 12:00 PM', '12:00 PM - 2:00 PM', '2:00 PM - 4:00 PM', '4:00 PM - 6:00 PM']

const CSS = `
.cbp-wrap{max-width:1060px;margin:0 auto;padding:24px 16px 64px}
.cbp-hero h1{font-size:2rem;line-height:1.15;margin:8px 0 10px}
.cbp-hero p{color:#3d4b63;max-width:70ch}
.cbp-points{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 22px}
.cbp-points span{background:#eef3fb;border:1px solid #d3e0f2;color:#12325f;border-radius:999px;padding:6px 12px;font-size:.85rem;font-weight:600}
.cbp-grid{display:grid;grid-template-columns:1fr 320px;gap:22px;align-items:start}
@media(max-width:860px){.cbp-grid{grid-template-columns:1fr}}
.cbp-card{background:#fff;border:1px solid #dde5f0;border-radius:14px;padding:20px;box-shadow:0 6px 24px rgba(6,13,29,.06)}
.cbp-card h2{margin:0 0 4px;font-size:1.15rem}
.cbp-card .sub{color:#5a6a84;font-size:.9rem;margin:0 0 14px}
.cbp-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:560px){.cbp-row{grid-template-columns:1fr}}
.cbp-field{margin-bottom:12px}
.cbp-field label{display:block;font-weight:700;font-size:.86rem;margin-bottom:5px;color:#16283f}
.cbp-field input,.cbp-field select,.cbp-field textarea{width:100%;box-sizing:border-box;padding:11px 12px;border:1.5px solid #c9d5e6;border-radius:9px;font:inherit;font-size:.95rem;background:#fbfcfe}
.cbp-field textarea{min-height:96px;resize:vertical}
.cbp-chips{display:flex;flex-wrap:wrap;gap:8px}
.cbp-chip{border:1.5px solid #c9d5e6;background:#fbfcfe;color:#16283f;border-radius:999px;padding:8px 13px;font:inherit;font-size:.88rem;font-weight:600;cursor:pointer}
.cbp-chip.on{background:#0b3d91;border-color:#0b3d91;color:#fff}
.cbp-err{display:none;background:#fdecec;border:1px solid #f3b8b8;color:#8c1d18;border-radius:9px;padding:10px 12px;font-size:.9rem;margin-bottom:12px}
.cbp-err.show{display:block}
.cbp-submit{width:100%;background:#c8102e;color:#fff;border:0;border-radius:10px;padding:14px;font:inherit;font-size:1rem;font-weight:800;cursor:pointer}
.cbp-submit[disabled]{opacity:.65;cursor:wait}
.cbp-note{font-size:.82rem;color:#5a6a84;margin-top:10px}
.cbp-side h3{margin:0 0 8px;font-size:1rem}
.cbp-side ul{margin:0 0 14px;padding-left:18px;color:#3d4b63;font-size:.92rem}
.cbp-side li{margin-bottom:6px}
.cbp-done{text-align:center;padding:12px 4px}
.cbp-done .ref{display:inline-block;background:#eef3fb;border:1px dashed #0b3d91;color:#0b3d91;border-radius:9px;padding:8px 16px;font-weight:800;letter-spacing:.04em;margin:10px 0}
.cbp-area{background:#fff7e8;border:1px solid #ecd9a8;color:#6b5510;border-radius:9px;padding:10px 12px;font-size:.9rem;margin:12px 0;text-align:left}
`

function CommercialBookingPage() {
  const initialCat = useMemo(() => {
    try {
      const cat = new URLSearchParams(window.location.search).get('cat') || ''
      return CATEGORIES.some((c) => c.key === cat) ? cat : ''
    } catch {
      return ''
    }
  }, [])

  const [form, setForm] = useState({
    company: '',
    contact: '',
    phone: '',
    email: '',
    businessType: 'Restaurant',
    address: '',
    city: '',
    zip: '',
    category: initialCat,
    units: '',
    issue: '',
    urgency: 'standard',
    plan: 'one-time',
    window: '',
  })
  // Belt-and-suspenders: the prerendered page hydrates with the
  // server state (no window on the server), so re-apply the ?cat=
  // pre-pick after mount whenever the initial state came up empty.
  useEffect(() => {
    try {
      const cat = new URLSearchParams(window.location.search).get('cat') || ''
      if (cat && CATEGORIES.some((c) => c.key === cat)) {
        setForm((f) => (f.category ? f : { ...f, category: cat }))
      }
    } catch {
      // no usable param — nothing to pre-pick
    }
  }, [])

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(null)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    const cat = CATEGORIES.find((c) => c.key === form.category)
    const fail = (msg) => setError(msg)
    if (form.company.trim().length < 2) return fail('Please add your business name.')
    if (form.contact.trim().length < 2) return fail('Please add a contact name.')
    if (form.phone.trim().length < 7) return fail('Please add a phone number we can reach.')
    if (form.address.trim().length < 5) return fail('Please add the service address.')
    if (!form.city) return fail('Please pick the service city.')
    if (!/^\d{5}$/.test(form.zip.trim())) return fail('Please add the 5-digit ZIP code for the service address.')
    if (!cat) return fail('Please pick the equipment category.')
    if (form.issue.trim().length < 3) return fail('Please describe the problem.')

    const urgencyLabel = URGENCY.find((u) => u.key === form.urgency)?.label || form.urgency
    const planLabel = PLAN_INTEREST.find((p) => p.key === form.plan)?.label || form.plan
    const issue = [
      '[COMMERCIAL BOOKING — topspeedappliance.net/commercial-booking]',
      `Company: ${form.company.trim()}`,
      `Business type: ${form.businessType}`,
      `Equipment: ${cat.label}`,
      form.units.trim() ? `Units affected: ${form.units.trim()}` : null,
      `Urgency: ${urgencyLabel}`,
      `Service plan: ${planLabel}`,
      `Issue: ${form.issue.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    setSubmitting(true)
    try {
      const booking = await bookGuest({
        customer: {
          name: form.contact.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          address: form.address.trim(),
        },
        city: form.city,
        zip: form.zip.trim(),
        appliance: cat.label,
        issue,
        preferredWindow: form.window ? preferredWindowFor(form.window) : undefined,
        source: 'FLAGSHIP_NET',
      })
      setDone(booking)
    } catch (err) {
      setSubmitting(false)
      setError(err.message || 'Something went wrong sending your request. Please call (844) 460-7038.')
    }
  }

  return (
    <div className="cbp-wrap">
      <style>{CSS}</style>
      <div className="cbp-hero">
        <p style={{ fontWeight: 800, letterSpacing: '.08em', color: '#c8102e', margin: 0 }}>COMMERCIAL BOOKING</p>
        <h1>Book commercial service — one form, straight to our Service Setters.</h1>
        <p>
          Tell us what is down and where. Your request goes directly into the Top Speed Service OS, a Service Setter calls you back to set the
          appointment, and your job is priced with a <strong>custom written quote before any work starts</strong> — commercial work is never
          priced sight-unseen.
        </p>
        <div className="cbp-points">
          <span>Priority dispatch for down equipment</span>
          <span>Custom written quotes</span>
          <span>Maintenance plans available</span>
          <span>Mon–Fri 8am–7pm · (844) 460-7038</span>
        </div>
      </div>

      <div className="cbp-grid">
        <div className="cbp-card">
          {done ? (
            <div className="cbp-done">
              <h2>Request received — thank you.</h2>
              <p>
                Your commercial service request is in. Reference:
                <br />
                <span className="ref">{done.referenceCode}</span>
              </p>
              {done.areaMessage ? <div className="cbp-area">{done.areaMessage}</div> : null}
              <p>
                A Service Setter will call <strong>{form.phone}</strong> to confirm the details and schedule your visit. Your written quote
                comes before any work begins — nothing is charged until you approve it.
              </p>
              <p>
                Need it faster? Call <a href={BOOKING_CONFIG.PHONE_LINK}>{BOOKING_CONFIG.PHONE_NUMBER}</a> and give your reference.
              </p>
              <p>
                <a href="/track">Track your request</a> · <a href="/commercial-appliance-repair">All commercial services</a>
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2>Commercial service request</h2>
              <p className="sub">Fields marked * are required. Priority and emergency requests go to the front of the setter queue during business hours.</p>
              <div className={`cbp-err${error ? ' show' : ''}`} role="alert">
                {error}
              </div>
              <div className="cbp-row">
                <div className="cbp-field">
                  <label htmlFor="cbp-company">Business name *</label>
                  <input id="cbp-company" value={form.company} onChange={set('company')} autoComplete="organization" placeholder="e.g. Seaside Diner LLC" />
                </div>
                <div className="cbp-field">
                  <label htmlFor="cbp-type">Business type</label>
                  <select id="cbp-type" value={form.businessType} onChange={set('businessType')}>
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="cbp-row">
                <div className="cbp-field">
                  <label htmlFor="cbp-contact">Contact name *</label>
                  <input id="cbp-contact" value={form.contact} onChange={set('contact')} autoComplete="name" placeholder="Who should we ask for?" />
                </div>
                <div className="cbp-field">
                  <label htmlFor="cbp-phone">Phone *</label>
                  <input id="cbp-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="(954) 555-0100" />
                </div>
              </div>
              <div className="cbp-field">
                <label htmlFor="cbp-email">Email</label>
                <input id="cbp-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="For the written quote and invoice" />
              </div>
              <div className="cbp-field">
                <label htmlFor="cbp-address">Service address *</label>
                <input id="cbp-address" value={form.address} onChange={set('address')} autoComplete="street-address" placeholder="Street address of the equipment" />
              </div>
              <div className="cbp-row">
                <div className="cbp-field">
                  <label htmlFor="cbp-city">City *</label>
                  <select id="cbp-city" value={form.city} onChange={set('city')}>
                    <option value="">Select…</option>
                    {SERVICE_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="cbp-field">
                  <label htmlFor="cbp-zip">ZIP *</label>
                  <input id="cbp-zip" inputMode="numeric" value={form.zip} onChange={set('zip')} autoComplete="postal-code" placeholder="33301" />
                </div>
              </div>
              <div className="cbp-field">
                <label>Equipment category *</label>
                <div className="cbp-chips">
                  {CATEGORIES.map((c) => (
                    <button
                      type="button"
                      key={c.key}
                      className={`cbp-chip${form.category === c.key ? ' on' : ''}`}
                      aria-pressed={form.category === c.key}
                      onClick={() => setForm((f) => ({ ...f, category: c.key }))}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="cbp-row">
                <div className="cbp-field">
                  <label htmlFor="cbp-units">Units affected</label>
                  <input id="cbp-units" inputMode="numeric" value={form.units} onChange={set('units')} placeholder="e.g. 2" />
                </div>
                <div className="cbp-field">
                  <label htmlFor="cbp-window">Preferred window</label>
                  <select id="cbp-window" value={form.window} onChange={set('window')}>
                    <option value="">First available</option>
                    {WINDOWS.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="cbp-field">
                <label htmlFor="cbp-urgency">Urgency</label>
                <select id="cbp-urgency" value={form.urgency} onChange={set('urgency')}>
                  {URGENCY.map((u) => (
                    <option key={u.key} value={u.key}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="cbp-field">
                <label htmlFor="cbp-plan">Service plan</label>
                <select id="cbp-plan" value={form.plan} onChange={set('plan')}>
                  {PLAN_INTEREST.map((p) => (
                    <option key={p.key} value={p.key}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="cbp-field">
                <label htmlFor="cbp-issue">Describe the problem *</label>
                <textarea id="cbp-issue" value={form.issue} onChange={set('issue')} placeholder="Brand, model if known, what it is doing (or not doing), and anything the tech should bring." />
              </div>
              <button type="submit" className="cbp-submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send Commercial Service Request'}
              </button>
              <p className="cbp-note">
                No charge to send this request. Commercial pricing is by custom written quote, approved by you before work starts. Hours:
                Mon–Fri 8am–7pm.
              </p>
            </form>
          )}
        </div>

        <aside className="cbp-card cbp-side">
          <h3>How commercial service works</h3>
          <ul>
            <li>
              <strong>1. You send one form.</strong> It lands in the Service Setters queue with your equipment, units and urgency attached.
            </li>
            <li>
              <strong>2. We call back and schedule.</strong> Priority and emergency requests move to the front of the queue during business
              hours.
            </li>
            <li>
              <strong>3. Written quote first.</strong> You approve the price in writing before any repair begins.
            </li>
            <li>
              <strong>4. Track it live.</strong> Follow your tech with Track My Tech, from en route to job done.
            </li>
          </ul>
          <h3>Have a commercial account?</h3>
          <p style={{ color: '#3d4b63', fontSize: '.92rem' }}>
            Businesses run their requests, quotes and invoices in the <a href="/applianceprocommercialaccounts">Appliance Pro commercial portal</a>{' '}
            — commercial only, behind your business login.
          </p>
          <h3>Recurring equipment?</h3>
          <p style={{ color: '#3d4b63', fontSize: '.92rem' }}>
            Ask for a maintenance plan in the form — scheduled care for refrigeration, cooking and laundry equipment, quoted in writing for
            your business.
          </p>
        </aside>
      </div>
    </div>
  )
}

export default CommercialBookingPage
