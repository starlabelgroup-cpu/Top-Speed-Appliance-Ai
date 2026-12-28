import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BOOKING_CONFIG } from '../config/bookingConfig'
import SeoLeadCaptureForm from '../components/SeoLeadCaptureForm'
import { RacingIcon } from '../components/RacingMotifs'
import { openSpeedy, useAttributionSearch, withAttribution } from '../lib/serviceOs'
import SeoLocationMap from '../components/SeoLocationMap'
import SeoDirectoryKit from '../components/SeoDirectoryKit'
import ZipDirectory from '../components/ZipDirectory'
import { useSeoLocations } from '../hooks/useSeoLocations'
import {
  SEO_COUNTIES,
  SEO_CITIES_BY_COUNTY,
  SEO_PROBLEMS,
  SEO_SERVICES,
  buildServiceLocationSlug,
  getCitySlug
} from '../data/seoLeadData'
import { useSeo } from '../utils/useSeo'
import { getPageMeta } from '../data/pageMeta'
import '../styles/seo-leads.css'

function safeOrigin() {
  if (typeof window === 'undefined') return 'https://topspeedappliance.net'
  return window.location.origin
}

export default function ServiceAreasPage() {
  const attrQs = useAttributionSearch()
  const canonicalPath = '/service-areas'
  const origin = safeOrigin()

  const { title, description } = getPageMeta(canonicalPath)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${origin}${canonicalPath}`,
    url: `${origin}${canonicalPath}`,
    name: title,
    description,
    isPartOf: {
      '@type': 'WebSite',
      name: BOOKING_CONFIG.BUSINESS_NAME,
      url: origin
    },
    about: {
      '@type': 'LocalBusiness',
      name: BOOKING_CONFIG.BUSINESS_NAME,
      telephone: BOOKING_CONFIG.PHONE_NUMBER,
      url: origin
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: SEO_COUNTIES.map((county, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${origin}/${county.slug}`,
        name: county.name
      }))
    }
  }

  useSeo({
    title,
    description,
    canonicalPath,
    ogImage: 'https://cdn.builder.io/api/v1/image/assets%2Fa186f40324f047e6b518d0ea27bf7f66%2F5b2cddc584514ebd90bab47dfa9fab6c?format=webp&width=1200',
    schema
  })

  const stopSummaryToggle = (event) => {
    event.stopPropagation()
  }

  const { status, source, locations } = useSeoLocations()
  const [selectedSlug, setSelectedSlug] = useState(null)
  const kitSlug = selectedSlug || locations[0]?.slug || ''

  const sourceLabel = status === 'loading'
    ? 'Loading service areas...'
    : source === 'supabase'
      ? 'Live service area data'
      : 'Built-in service area data'

  return (
    <main id="main-content" tabindex="-1" className="seo-leads-page">
      <section className="seo-leads-hero">
        <div className="seo-leads-hero-inner">
          <div className="seo-leads-hero-badge"><span className="ts-eyebrow-icon" aria-hidden="true"><RacingIcon name="road" size={16} /></span>Local SEO • Directories • QR Codes</div>
          <h1 className="seo-leads-hero-title">Find Appliance Repair Pages for Every City</h1>
          <p className="seo-leads-hero-subtitle">
            Use these pages for Google search, online directories, and QR stickers. Each link is optimized for local intent and includes fast booking options.
          </p>

          <figure className="ts-poster ts-poster-graphic ts-band-poster">
            <img src="/visuals/visual-cities.webp" alt="Top Speed Appliance — serving 12 Broward cities — call 844-460-7038" />
            {/* Baked call band on this creative carries the wrong phone
                (954-931-7997) — covered by the live band, public number. */}
            <span className="ts-call-band" aria-hidden="true">CALL NOW · 844-460-7038</span>
          </figure>
          <div className="seo-leads-hero-actions">
            <button type="button" className="cta-button seo-leads-hero-cta" onClick={openSpeedy}>Book Online</button>
            <a className="cta-button seo-leads-hero-cta secondary" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER}</a>
            <Link className="cta-button seo-leads-hero-cta secondary" to={withAttribution('/service-request', attrQs)}>Service Request</Link>
          </div>
        </div>
      </section>

      <section className="seo-leads-content">
        <div className="seo-leads-panel seo-leads-map-panel">
          <h2 className="seo-leads-panel-title">Service Area Map</h2>
          <p className="seo-leads-panel-text">Select a marker to load that city's page URL and QR code below. {sourceLabel}.</p>
          <SeoLocationMap locations={locations} selectedSlug={kitSlug} onSelect={setSelectedSlug} />
        </div>
      </section>

      <section className="seo-leads-content">
        <div className="seo-leads-grid">
          <div className="seo-leads-panel">
            <h2 className="seo-leads-panel-title">Counties We Serve</h2>
            <p className="seo-leads-panel-text">Pick a county to see city links and local service pages.</p>

            <div className="seo-leads-county-list">
              {SEO_COUNTIES.map(county => (
                <details key={county.slug} className="seo-leads-county">
                  <summary className="seo-leads-county-summary">
                    <span className="seo-leads-county-name">{county.name}</span>
                    <span className="seo-leads-county-links">
                      <Link
                        className="seo-leads-inline-link"
                        to={`/${county.slug}`}
                        onClick={stopSummaryToggle}
                        onPointerDown={stopSummaryToggle}
                      >
                        County page
                      </Link>
                      <Link
                        className="seo-leads-inline-link"
                        to={`/${buildServiceLocationSlug('appliance-repair', county.slug)}`}
                        onClick={stopSummaryToggle}
                        onPointerDown={stopSummaryToggle}
                      >
                        Appliance repair
                      </Link>
                    </span>
                  </summary>

                  <div className="seo-leads-county-body">
                    <div className="seo-leads-city-grid">
                      {(SEO_CITIES_BY_COUNTY[county.slug] || []).map(city => {
                        const citySlug = getCitySlug(city)
                        const applianceRepairSlug = buildServiceLocationSlug('appliance-repair', citySlug)
                        return (
                          <div key={citySlug} className="seo-leads-city-card">
                            <h3 className="seo-leads-city-name">{city}</h3>
                            <div className="seo-leads-city-links">
                              <Link className="seo-leads-city-link" to={`/${applianceRepairSlug}`}>Appliance Repair</Link>
                              {SEO_SERVICES.filter(s => s.slug !== 'appliance-repair').map(service => (
                                <Link
                                  key={service.slug}
                                  className="seo-leads-city-link"
                                  to={`/${buildServiceLocationSlug(service.slug, citySlug)}`}
                                >
                                  {service.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>

          <div className="seo-leads-panel">
            <h2 className="seo-leads-panel-title">Common Problems (Search Pages)</h2>
            <p className="seo-leads-panel-text">These pages match "near me" problem searches and capture leads fast.</p>

            <div className="seo-leads-problem-grid">
              {SEO_PROBLEMS.map(problem => (
                <Link key={problem.slug} to={withAttribution(`/${problem.slug}`, attrQs)} className="seo-leads-problem-card">
                  <h3 className="seo-leads-problem-title">{problem.title}</h3>
                  <p className="seo-leads-problem-text">{problem.summary}</p>
                  <span className="seo-leads-problem-cta">View page →</span>
                </Link>
              ))}
            </div>

          </div>

          <SeoLeadCaptureForm source="seo" contextLabel="Service Areas Hub" defaultIssue="" />
        </div>
      </section>

      <section className="seo-leads-content">
        <div className="seo-leads-panel seo-leads-kit-panel">
          <h2 className="seo-leads-panel-title">Directory &amp; QR Kit</h2>
          <p className="seo-leads-panel-text">Copy a city page URL for directory listings, or download its QR code for stickers and flyers.</p>
          {locations.length > 0 && (
            <SeoDirectoryKit locations={locations} selectedSlug={kitSlug} onSelect={setSelectedSlug} />
          )}
        </div>
      </section>

      <div data-tsl-listings></div>

      <ZipDirectory />

      <section className="seo-leads-footer">
        <div className="seo-leads-footer-inner">
          <h2 className="seo-leads-footer-title">Need Appliance Repair?</h2>
          <p className="seo-leads-footer-text">Call or book online and get fast service across Palm Beach, Broward, and Miami-Dade.</p>
          <div className="seo-leads-footer-actions">
            <a className="cta-button" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER}</a>
            <button type="button" className="cta-button primary-btn" onClick={openSpeedy}>Book Online</button>
            <Link className="cta-button secondary-btn" to="/">Back to Home</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
