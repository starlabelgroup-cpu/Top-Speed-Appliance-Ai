import { useEffect, useState } from 'react'

/**
 * Top Speed Service OS — API client for topspeedappliance.net
 *
 * The .net site is a front door of the same Service OS that powers
 * topspeedserviceos.com: guest bookings made here go through the public
 * POST /speedy/book endpoint and land in the Service Setters queue in
 * Book OS (source: FLAGSHIP_NET), and customers can track a job with the
 * reference from their confirmation via GET /bookings/track/:reference.
 */

export const SERVICE_OS_API_BASE = 'https://top-speed-service-os.vercel.app/api/v1'

/** The Service OS flagship — where the live customer/staff apps live. */
export const SERVICE_OS_WEB = 'https://topspeedserviceos.com'

export const SERVICE_OS_LINKS = {
  home: SERVICE_OS_WEB,
  app: `${SERVICE_OS_WEB}/app`,
  speedy: `${SERVICE_OS_WEB}/speedy`,
  tech: `${SERVICE_OS_WEB}/tech`,
  signup: `${SERVICE_OS_WEB}/signup`,
  resetPassword: `${SERVICE_OS_WEB}/reset-password`,
  garage: `${SERVICE_OS_WEB}/garage`,
  connectProApp: `${SERVICE_OS_WEB}/connect-pro-app`,
  appliancePro: `${SERVICE_OS_WEB}/appliance-pro`,
  propertyManagers: `${SERVICE_OS_WEB}/property-managers`,
  offers: `${SERVICE_OS_WEB}/offers-rewards`,
  local: `${SERVICE_OS_WEB}/local`,
  localDirectory: `${SERVICE_OS_WEB}/local#directory`,
  localReviews: `${SERVICE_OS_WEB}/local#reviews`,
  media: `${SERVICE_OS_WEB}/media`,
  mediaVideos: `${SERVICE_OS_WEB}/videos`,
  mediaLive: `${SERVICE_OS_WEB}/live`,
  mediaPublishing: `${SERVICE_OS_WEB}/publishing`,
  mediaNews: `${SERVICE_OS_WEB}/news`,
  mediaSocial: `${SERVICE_OS_WEB}/social`,
  ads: `${SERVICE_OS_WEB}/ads`,
  advertise: `${SERVICE_OS_WEB}/advertise`,
  book: `${SERVICE_OS_WEB}/book`,
  refer: `${SERVICE_OS_WEB}/refer`,
  providerNetwork: 'https://topspeedapplianceservice.com',
  connect: `${SERVICE_OS_WEB}/connect`,
  pulseStream: `${SERVICE_OS_WEB}/pulsestream`,
  topSpeed360: `${SERVICE_OS_WEB}/top-speed-360`,
  speedyVideo: `${SERVICE_OS_WEB}/speedy-video`,
  applianceX: `${SERVICE_OS_WEB}/appliance-x`,
  applianceFix: `${SERVICE_OS_WEB}/appliance-fix`,
  getApps: `${SERVICE_OS_WEB}/app-download`,
  applianceExpress: `${SERVICE_OS_WEB}/appliance-express`,
  speedHome: `${SERVICE_OS_WEB}/speed-home`,
  cleanoutVents: `${SERVICE_OS_WEB}/cleanout-vents-site`,
}

// Service area — mirrors apps/api/src/config/serviceAreas.js in the
// Service OS (12 Broward County cities; the API re-validates every ZIP).
export const SERVICE_AREAS = [
  { city: 'Lauderhill', zips: ['33313', '33319', '33351'] },
  { city: 'Plantation', zips: ['33313', '33317', '33322', '33323', '33324', '33325', '33388'] },
  { city: 'Sunrise', zips: ['33313', '33322', '33323', '33326', '33351'] },
  { city: 'Tamarac', zips: ['33309', '33319', '33321', '33351', '33359'] },
  {
    city: 'Fort Lauderdale',
    zips: ['33301', '33302', '33303', '33304', '33305', '33306', '33307', '33308', '33309', '33311', '33312', '33313', '33314', '33315', '33316', '33317', '33319', '33334'],
  },
  { city: 'Lauderdale Lakes', zips: ['33309', '33311', '33313', '33319'] },
  { city: 'North Lauderdale', zips: ['33068', '33319'] },
  { city: 'Davie', zips: ['33312', '33314', '33317', '33324', '33325', '33326', '33328', '33329', '33330', '33331', '33332'] },
  { city: 'Coral Springs', zips: ['33065', '33067', '33071', '33073', '33075', '33076', '33077'] },
  { city: 'Pompano Beach', zips: ['33060', '33061', '33062', '33063', '33064', '33066', '33067', '33068', '33069', '33072', '33073', '33074'] },
  { city: 'Oakland Park', zips: ['33309', '33311', '33334'] },
  { city: 'Margate', zips: ['33063', '33068', '33073', '33093'] },
]

export const SERVICE_CITIES = SERVICE_AREAS.map(({ city }) => city)

export const APPLIANCES = [
  'Refrigerator',
  'Washer',
  'Dryer',
  'Oven/Range',
  'Dishwasher',
  'Freezer/Ice Maker',
  'Microwave',
  'Garbage Disposal',
  'Installation',
]

/** Cities served by a ZIP (a ZIP can straddle more than one). */
export function citiesForZip(zip) {
  return SERVICE_AREAS.filter((area) => area.zips.includes(zip)).map(({ city }) => city)
}

/** Pull the first 5-digit ZIP out of a free-text address. */
export function extractZip(text) {
  const match = String(text || '').match(/\b(\d{5})(?:-\d{4})?\b/)
  return match ? match[1] : ''
}

const WINDOW_BY_START_HOUR = { 8: '08-10', 10: '10-12', 12: '12-14', 14: '14-16', 16: '16-18' }

/**
 * Normalize a form's time value to a Service OS booking-window code
 * ('08-10', '10-12', '12-14', '14-16', '16-18'). Accepts a window code
 * itself, a 12-hour range label ('8:00 AM - 10:00 AM'), or an <input
 * type="time"> value ('08:30'). Returns undefined when the value does
 * not fall inside a booking window.
 */
export function preferredWindowFor(value) {
  if (!value) return undefined
  const v = String(value).trim()
  if (/^\d{2}-\d{2}$/.test(v)) return v
  const label = v.match(/^(\d{1,2})(?::\d{2})?\s*(AM|PM)/i)
  if (label) {
    let hour = parseInt(label[1], 10) % 12
    if (/pm/i.test(label[2])) hour += 12
    return WINDOW_BY_START_HOUR[hour]
  }
  const time = v.match(/^(\d{1,2}):\d{2}/)
  if (time) return WINDOW_BY_START_HOUR[parseInt(time[1], 10)]
  return undefined
}

async function api(path, options) {
  let response
  try {
    response = await fetch(`${SERVICE_OS_API_BASE}${path}`, options)
  } catch {
    const error = new Error('Could not reach the booking system. Please check your connection or call (844) 460-7038.')
    error.status = 0
    throw error
  }
  const json = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(json.error || `Request failed (${response.status})`)
    error.status = response.status
    error.serviceCities = json.serviceCities
    error.details = json.details
    throw error
  }
  return json.data
}

/**
 * Create a guest booking in the Service OS. Resolves with
 * { referenceCode, status, city, appliance, preferredWindow, diagnosticFee }.
 * Throws an Error with .status (400/422/…) and the API's message on failure.
 */
export async function bookGuest(payload) {
  const code = referralCode()
  let body = code && !payload.referralCode ? { ...payload, referralCode: code } : payload
  // Conversion tracking (2026-11-20): the structured attribution fields
  // ride every guest booking into the ServiceRequest record, where the
  // offline-conversion export reads the click IDs back out. Additive —
  // the [via: …] issue tag the callers build is unchanged, and any
  // field a caller set itself always wins.
  body = attributionFields(body)
  const data = await api('/speedy/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  try {
    if (typeof window !== 'undefined' && data?.referenceCode) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'booking_submitted', reference_code: data.referenceCode })
    }
  } catch {
    // Measurement must never break a booking.
  }
  return data
}

/* ------------------------------------------------------------------ */
/* ApplianceReferral — referral-code capture + public program reads    */
/*                                                                     */
/* A referral link lands anywhere on this site as ?c=CODE (the same    */
/* param the flagship /refer page uses). The code is kept in           */
/* sessionStorage and attached to every guest booking (bookGuest       */
/* above), so the booking is attributed to the referrer in the         */
/* Service OS. The two $25s stay distinct: the referrer earns a $25    */
/* service CREDIT per completed referral; the friend gets the          */
/* published $25-OFF-first-repair welcome offer.                       */
/* ------------------------------------------------------------------ */

const REFERRAL_STORAGE_KEY = 'tsos_referral_code'

/**
 * Capture a referral code from the current URL (?c= or ?ref=) into
 * sessionStorage and return the stored code ('' when none). Client-only
 * — returns '' during prerendering.
 */
export function captureReferralCode() {
  if (typeof window === 'undefined') return ''
  try {
    const fromUrl = new URLSearchParams(window.location.search)
    const fresh = (fromUrl.get('c') || fromUrl.get('ref') || '').trim().toUpperCase()
    if (fresh) {
      try {
        window.sessionStorage.setItem(REFERRAL_STORAGE_KEY, fresh)
      } catch {
        // storage unavailable — the code still applies to this page view
      }
      return fresh
    }
    return window.sessionStorage.getItem(REFERRAL_STORAGE_KEY) || ''
  } catch {
    return ''
  }
}

/** The visitor's referral code, capturing from the URL first. */
export function referralCode() {
  return captureReferralCode()
}

/**
 * Public referral lookup for the "referred by" banner: resolves with
 * { valid, referrerFirstName, welcomeOffer } or null for a bad code.
 */
export function resolveReferral(code) {
  const c = encodeURIComponent(String(code || '').trim().toUpperCase())
  if (!c) return Promise.resolve(null)
  return api(`/referrals/resolve/${c}`).catch(() => null)
}

/** Public leaderboard: [{ displayName, completedReferrals }] + totalReferrers. */
export function fetchLeaderboard() {
  return api('/referrals/leaderboard').catch(() => ({ leaders: [], totalReferrers: 0 }))
}

/**
 * Public Track My Tech lookup: reference (TS-XXXXXX) + the phone number
 * on the booking. Resolves with the tracking state (stageIndex 0–7,
 * stageLabels, stageLabel8, technician, etaMinutes, …).
 */
export function trackBooking(reference, phone) {
  const ref = encodeURIComponent(String(reference || '').trim().toUpperCase())
  const ph = encodeURIComponent(String(phone || '').trim())
  return api(`/bookings/track/${ref}?phone=${ph}`)
}

/**
 * "Open in my app" claim link. This site books as a guest, so there is
 * no session to carry into the apps. Given a booking reference + the
 * phone on that booking (the same check Track My Tech uses), the
 * Service OS emails a one-time sign-in link — 5 minutes, single use —
 * for the account matching the booking's email/phone. Resolves with
 * { ok, message }; the message is honest in both directions (account
 * found → link sent; no account → create one with the same email/phone
 * and the history connects automatically). Rejects with the API's
 * message when the reference/phone pair matches no booking.
 */
export function claimSignInLink(reference, phone) {
  return api('/auth/claim-link', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      reference: String(reference || '').trim().toUpperCase(),
      phone: String(phone || '').trim(),
    }),
  })
}

/* ------------------------------------------------------------------ */
/* Attribution                                                         */
/*                                                                     */
/* Campaign/source params (?src=, utm_*, campaign ids, keywords) are   */
/* captured on arrival, kept in sessionStorage as a first-touch        */
/* fallback, forwarded across internal navigation, and folded into     */
/* the booking's [via: …] tag so Service Setters can see where a       */
/* request came from — the same attribution the Service OS Local OS    */
/* directory uses when it books with ?src=local-directory.             */
/* ------------------------------------------------------------------ */

export const ATTRIBUTION_PARAMS = [
  'src',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'campaignid',
  'campaign_id',
  'keyword',
  'gclid',
  'fbclid',
  'msclkid',
]

const ATTRIBUTION_STORAGE_KEY = 'ts_attribution'

/**
 * The visitor's attribution params as a URLSearchParams: the current
 * URL wins; when the URL carries none (e.g. after internal navigation
 * dropped them), the values captured on arrival fill in. Reading also
 * captures fresh URL params into sessionStorage. Client-only — returns
 * an empty set during prerendering.
 */
export function attributionParams() {
  const merged = new URLSearchParams()
  if (typeof window === 'undefined') return merged
  try {
    const fromUrl = new URLSearchParams(window.location.search)
    let found = false
    for (const key of ATTRIBUTION_PARAMS) {
      const value = fromUrl.get(key)
      if (value) {
        merged.set(key, value)
        found = true
      }
    }
    if (found) {
      try {
        window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, merged.toString())
      } catch {
        // storage unavailable — URL params still apply to this page
      }
      return merged
    }
    const stored = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY)
    if (stored) {
      const fromStore = new URLSearchParams(stored)
      for (const key of ATTRIBUTION_PARAMS) {
        const value = fromStore.get(key)
        if (value) merged.set(key, value)
      }
    }
  } catch {
    // storage/URL unavailable — no attribution
  }
  return merged
}

/** '?src=…&utm_source=…' for the current visitor, or '' when none. */
export function attributionSearch() {
  const qs = attributionParams().toString()
  return qs ? `?${qs}` : ''
}

const STRUCTURED_ATTRIBUTION = [
  ['utm_source', 'utmSource'],
  ['utm_medium', 'utmMedium'],
  ['utm_campaign', 'utmCampaign'],
  ['utm_term', 'utmTerm'],
  ['utm_content', 'utmContent'],
  ['gclid', 'gclid'],
  ['fbclid', 'fbclid'],
  ['msclkid', 'msclkid'],
]

/**
 * The structured attribution fields for a booking body (conversion
 * tracking, 2026-11-20): the same params attributionParams() captures,
 * mapped onto the Service OS intake's attribution fields so they land
 * on the ServiceRequest record itself — not only in the [via: …] tag.
 * A field the caller already set always wins; absent params stay
 * absent. Also stamps via/page when the caller did not, so the
 * booking's source is identifiable in Oversight and the export.
 */
export function attributionFields(body) {
  const params = attributionParams()
  const out = { ...body }
  for (const [param, field] of STRUCTURED_ATTRIBUTION) {
    const value = params.get(param)
    if (value && !out[field]) out[field] = value.slice(0, 200)
  }
  if (!out.via) out.via = 'topspeedappliance.net'
  if (!out.page && typeof window !== 'undefined') {
    try {
      out.page = window.location.href.split('#')[0].slice(0, 1000)
    } catch {
      // no page stamp — the booking itself is unaffected
    }
  }
  return out
}

/**
 * The [via: …] tag body for a booking issue, from attribution params.
 * Format for the long-standing params is unchanged ('src campaign:X
 * kw:Y'); utm values fold in when present.
 */
export function buildViaTag(params) {
  const parts = []
  if (params.get('src')) parts.push(params.get('src'))
  const campaignId = params.get('campaignid') || params.get('campaign_id') || params.get('utm_campaign')
  if (campaignId) parts.push(`campaign:${campaignId}`)
  if (params.get('keyword')) parts.push(`kw:${params.get('keyword')}`)
  const utmBits = [params.get('utm_source'), params.get('utm_medium')].filter(Boolean)
  if (utmBits.length) parts.push(`utm:${utmBits.join('/')}`)
  if (params.get('utm_term')) parts.push(`term:${params.get('utm_term')}`)
  return parts.join(' ')
}

/** Append an attribution query string ('?a=b' or '') to an internal path. */
export function withAttribution(path, qs) {
  if (!qs) return path
  const glue = path.includes('?') ? '&' : '?'
  return `${path}${glue}${qs.replace(/^\?/, '')}`
}

/**
 * Track My Tech via a secure per-job tracking link (?t=<token>).
 * The token is issued by Service Setters from the Track Console; only
 * its SHA-256 hash is stored server-side, links expire 7 days after
 * issue (and 24h after completion), and the response carries a live
 * technicianLocation only while the tech is en route and sharing GPS.
 * Resolves with the same tracking shape as trackBooking.
 */
/** Open the floating Speedy panel (SpeedyFloat listens for this event). */
export function openSpeedy() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('ts-open-speedy'))
  }
}

/**
 * Open the Turbo Search panel. The embed (turbo-search-embed.js, loaded
 * by the page template) exposes no API — its floating button (.tsw-btn)
 * is the open trigger — so click it, retrying briefly in case the
 * deferred embed script has not run yet.
 */
export function openTurboSearch() {
  if (typeof window === 'undefined') return
  let tries = 0
  const clickBtn = () => {
    const btn = document.querySelector('.tsq-btn') || document.querySelector('.tsw-btn')
    if (btn) {
      btn.click()
      return
    }
    if (tries++ < 20) setTimeout(clickBtn, 150)
  }
  clickBtn()
}

export function openGuide() {
  if (typeof window === 'undefined') return
  let tries = 0
  const clickBtn = () => {
    const btn = document.querySelector('.sg-btn')
    if (btn) {
      btn.click()
      return
    }
    if (tries++ < 20) setTimeout(clickBtn, 150)
  }
  clickBtn()
}

export function trackByToken(token) {
  const t = encodeURIComponent(String(token || '').trim())
  return api(`/tracking/by-token/${t}`)
}

/**
 * React hook: the attribution query string for internal links. Starts
 * empty (matching the prerendered HTML) and fills in after mount, so
 * hydrated pages never mismatch. Using it also captures the params
 * for the rest of the session.
 */
export function useAttributionSearch() {
  const [qs, setQs] = useState('')
  useEffect(() => {
    setQs(attributionSearch())
  }, [])
  return qs
}
