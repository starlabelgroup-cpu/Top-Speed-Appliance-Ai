import React, { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BOOKING_CONFIG } from '../config/bookingConfig'
import SeoLeadCaptureForm from '../components/SeoLeadCaptureForm'
import { SERVICE_CITIES, openSpeedy, useAttributionSearch, withAttribution } from '../lib/serviceOs'
import {
  SEO_BRANDS,
  SEO_COUNTIES,
  SEO_CITIES_BY_COUNTY,
  SEO_PROBLEMS,
  SEO_SERVICES,
  buildServiceLocationSlug,
  findCityBySlug,
  findCountyBySlug,
  findProblemBySlug,
  findServiceBySlug,
  getCitySlug
} from '../data/seoLeadData'
import { titleCase } from '../utils/slug'
import { useSeo } from '../utils/useSeo'
import { AdSection, TopsUpdatesSlot, FlyRotationSlot } from '../components/AdSlots'
import { posterCoverFor, POSTER_COVER_TEXT } from '../utils/posterCover'
import '../styles/seo-leads.css'

function safeOrigin() {
  if (typeof window === 'undefined') return 'https://topspeedappliance.net'
  return window.location.origin
}

function buildBreadcrumb({ origin, label, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${origin}/`
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: label,
        item: `${origin}${path}`
      }
    ]
  }
}

function buildServiceSchema({ origin, canonicalPath, service, areaName, areaType }) {
  const areaServed = areaType === 'county'
    ? {
        '@type': 'AdministrativeArea',
        name: areaName,
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'FL',
          addressCountry: 'US'
        }
      }
    : {
        '@type': 'City',
        name: areaName,
        address: {
          '@type': 'PostalAddress',
          addressRegion: 'FL',
          addressCountry: 'US'
        }
      }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${origin}${canonicalPath}#service`,
    name: `${service.name} in ${areaName}`,
    serviceType: service.name,
    areaServed,
    provider: {
      '@type': 'LocalBusiness',
      name: service.partner || BOOKING_CONFIG.BUSINESS_NAME,
      telephone: BOOKING_CONFIG.PHONE_NUMBER,
      url: origin
    },
    // Partner-handled services (e.g. dryer vent cleaning by Cleanout Vents)
    // are never offered as bookable through Top Speed, so they carry no
    // ReserveAction pointing at the Top Speed booking flow.
    ...(service.partner
      ? {}
      : {
          potentialAction: {
            '@type': 'ReserveAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: 'https://www.topspeedappliance.net/service-request',
              actionPlatform: [
                'http://schema.org/DesktopWebPlatform',
                'http://schema.org/MobileWebPlatform'
              ]
            }
          }
        })
  }
}

function buildFaqSchema({ origin, canonicalPath, problem }) {
  const questions = [
    {
      name: `How fast can I get help for ${problem.title.toLowerCase()}?`,
      text: 'We book appointments Monday–Friday, 8 AM–7 PM across South Florida. Book online or call (844) 460-7038 and we will confirm the earliest window for your area.'
    },
    {
      name: `Is ${problem.title.toLowerCase()} dangerous?`,
      text: 'Some appliance problems can be unsafe (overheating, electrical faults, water leaks). If you smell burning, see sparks, or have active leaks, turn the appliance off and call for service.'
    },
    {
      name: 'What areas do you service?',
      text: 'We serve Broward, Palm Beach, and Miami-Dade County including major cities like Fort Lauderdale, Boca Raton, West Palm Beach, and Miami.'
    }
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${origin}${canonicalPath}#faq`,
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.name,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.text
      }
    }))
  }
}

function parseServiceLocationSlug(seoSlug) {
  const services = [...SEO_SERVICES].sort((a, b) => b.slug.length - a.slug.length)

  for (const service of services) {
    if (seoSlug === service.slug) {
      return { service, locationType: 'none', locationSlug: null }
    }

    if (seoSlug.startsWith(`${service.slug}-`)) {
      const locationSlug = seoSlug.slice(service.slug.length + 1)
      if (!locationSlug) continue

      const county = findCountyBySlug(locationSlug)
      if (county) {
        return { service, locationType: 'county', locationSlug, locationName: county.name }
      }

      const cityName = findCityBySlug(locationSlug)
      if (cityName) {
        return { service, locationType: 'city', locationSlug, locationName: cityName }
      }
    }
  }

  return null
}

function cityCountyName(cityName) {
  const citySlug = getCitySlug(cityName)
  for (const county of SEO_COUNTIES) {
    const cities = SEO_CITIES_BY_COUNTY[county.slug] || []
    if (cities.some(city => getCitySlug(city) === citySlug)) {
      return county.name
    }
  }
  return 'South Florida'
}

function buildRelatedCityLinks(cityName, serviceSlug) {
  const slug = getCitySlug(cityName)
  return SEO_SERVICES.map(service => ({
    label: service.name,
    to: `/${buildServiceLocationSlug(service.slug, slug)}`,
    active: service.slug === serviceSlug
  }))
}

export default function SeoLandingPage() {
  const { seoSlug } = useParams()
  const attrQs = useAttributionSearch()
  const origin = safeOrigin()
  const canonicalPath = `/${seoSlug}`

  const pageModel = useMemo(() => {
    const problem = findProblemBySlug(seoSlug)
    if (problem) return { type: 'problem', problem }

    const county = findCountyBySlug(seoSlug)
    if (county) return { type: 'county', county }

    const cityName = findCityBySlug(seoSlug)
    if (cityName) return { type: 'city', cityName }

    const parsed = parseServiceLocationSlug(seoSlug)
    if (parsed && parsed.service && parsed.locationType !== 'none') {
      return { type: 'service-location', ...parsed }
    }

    if (parsed && parsed.service && parsed.locationType === 'none') {
      return { type: 'service', service: parsed.service }
    }

    return { type: 'not-found' }
  }, [seoSlug])

  const seo = useMemo(() => {
    if (pageModel.type === 'problem') {
      const { problem } = pageModel
      const title = `${problem.title} | Top Speed Appliance`
      const description = `${problem.summary} Top Speed Appliance provides appliance repair across Broward, Palm Beach, and Miami-Dade. Call ${BOOKING_CONFIG.PHONE_NUMBER}.`

      return {
        title,
        description,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb({ origin, label: problem.title, path: canonicalPath }),
            buildServiceSchema({
              origin,
              canonicalPath,
              service: findServiceBySlug(problem.relatedServiceSlug) || { name: 'Appliance Repair' },
              areaName: 'South Florida',
              areaType: 'region'
            }),
            buildFaqSchema({ origin, canonicalPath, problem })
          ]
        }
      }
    }

    if (pageModel.type === 'county') {
      const title = `Appliance Repair in ${pageModel.county.name} | Top Speed Appliance`
      const description = `Need appliance repair in ${pageModel.county.name}? Same-day service available. Book online or call ${BOOKING_CONFIG.PHONE_NUMBER} for fast help.`

      return {
        title,
        description,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb({ origin, label: pageModel.county.name, path: canonicalPath }),
            {
              '@type': 'CollectionPage',
              '@id': `${origin}${canonicalPath}`,
              url: `${origin}${canonicalPath}`,
              name: title,
              description
            }
          ]
        }
      }
    }

    if (pageModel.type === 'city') {
      const countyName = cityCountyName(pageModel.cityName)
      const title = `Appliance Repair in ${pageModel.cityName} FL | Top Speed Appliance`
      const description = `Looking for appliance repair in ${pageModel.cityName}? We serve ${countyName} with appointments Monday–Friday, 8 AM–7 PM. Call ${BOOKING_CONFIG.PHONE_NUMBER} or book online.`

      return {
        title,
        description,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb({ origin, label: pageModel.cityName, path: canonicalPath }),
            {
              '@type': 'WebPage',
              '@id': `${origin}${canonicalPath}`,
              url: `${origin}${canonicalPath}`,
              name: title,
              description
            }
          ]
        }
      }
    }

    if (pageModel.type === 'service-location') {
      const { service, locationName, locationType } = pageModel
      const areaLabel = locationType === 'county' ? locationName : `${locationName} FL`
      const title = `${service.name} in ${areaLabel} | Top Speed Appliance`
      const description = service.partner
        ? `${service.short} Serving ${areaLabel}.`
        : `${service.short} Serving ${areaLabel}. Call ${BOOKING_CONFIG.PHONE_NUMBER} or book online with Top Speed Appliance.`

      return {
        title,
        description,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb({ origin, label: `${service.name} in ${areaLabel}`, path: canonicalPath }),
            buildServiceSchema({
              origin,
              canonicalPath,
              service,
              areaName: locationName,
              areaType: locationType
            })
          ]
        }
      }
    }

    if (pageModel.type === 'service') {
      const title = `${pageModel.service.name} Near Me | Top Speed Appliance`
      const description = pageModel.service.partner
        ? `${pageModel.service.short} Serving Broward, Palm Beach, and Miami-Dade.`
        : `${pageModel.service.short} Serving Broward, Palm Beach, and Miami-Dade. Call ${BOOKING_CONFIG.PHONE_NUMBER} or book online.`

      return {
        title,
        description,
        schema: {
          '@context': 'https://schema.org',
          '@graph': [
            buildBreadcrumb({ origin, label: pageModel.service.name, path: canonicalPath }),
            buildServiceSchema({
              origin,
              canonicalPath,
              service: pageModel.service,
              areaName: 'South Florida',
              areaType: 'region'
            })
          ]
        }
      }
    }

    const title = 'Page Not Found | Top Speed Appliance'
    const description = `We could not find this page. For service, call ${BOOKING_CONFIG.PHONE_NUMBER} or book online.`

    return {
      title,
      description,
      schema: buildBreadcrumb({ origin, label: 'Not Found', path: canonicalPath })
    }
  }, [pageModel, origin, canonicalPath])

  useSeo({
    title: seo.title,
    description: seo.description,
    canonicalPath,
    ogImage: 'https://cdn.builder.io/api/v1/image/assets%2Fa186f40324f047e6b518d0ea27bf7f66%2F5b2cddc584514ebd90bab47dfa9fab6c?format=webp&width=1200',
    schema: seo.schema
  })

  if (pageModel.type === 'not-found') {
    return (
      <main id="main-content" tabindex="-1" className="seo-landing-page">
        <section className="seo-landing-header">
          <h1 className="seo-landing-title">Page Not Found</h1>
          <p className="seo-landing-subtitle">The page you are looking for does not exist.</p>
          <div className="seo-landing-actions">
            <Link className="cta-button" to="/service-areas">Service Areas</Link>
            <Link className="cta-button" to="/">Back to Home</Link>
          </div>
        </section>
      </main>
    )
  }

  const leadContext = (() => {
    if (pageModel.type === 'problem') return pageModel.problem.title
    if (pageModel.type === 'county') return pageModel.county.name
    if (pageModel.type === 'city') return pageModel.cityName
    if (pageModel.type === 'service-location') return `${pageModel.service.name} - ${pageModel.locationName}`
    if (pageModel.type === 'service') return pageModel.service.name
    return 'Website'
  })()

  const leadDefaultIssue = (() => {
    if (pageModel.type === 'problem') return pageModel.problem.title
    if (pageModel.type === 'service-location') return `${pageModel.service.name} in ${pageModel.locationName}`
    if (pageModel.type === 'service') return pageModel.service.name
    return ''
  })()

  // Prefill the lead form's booking fields from the page's own context
  // when they map onto the Service OS service area / appliances.
  const leadDefaultCity = (() => {
    const candidate =
      pageModel.type === 'city' ? pageModel.cityName
      : pageModel.type === 'service-location' ? pageModel.locationName
      : ''
    return SERVICE_CITIES.includes(candidate) ? candidate : ''
  })()

  const leadDefaultAppliance = (() => {
    if (pageModel.type === 'service' || pageModel.type === 'service-location') {
      return pageModel.service?.name === 'Appliance Installation' ? 'Installation' : ''
    }
    return ''
  })()

  const serviceLocationLinks = pageModel.type === 'service-location' && pageModel.locationType === 'city'
    ? buildRelatedCityLinks(pageModel.locationName, pageModel.service.slug)
    : null

  const countyCityLinks = pageModel.type === 'county'
    ? (SEO_CITIES_BY_COUNTY[pageModel.county.slug] || []).map(city => ({
        city,
        citySlug: getCitySlug(city)
      }))
    : null

  const banner = (() => {
    const slug = (pageModel.service?.slug || seoSlug || '').toLowerCase()
    if (pageModel.type === 'city' || pageModel.type === 'county') return { src: '/visuals/visual-cities.webp', mode: 'graphic' }
    if (slug.includes('refrigerator') || slug.includes('fridge')) return { src: '/images/service/refrigerator-service.webp', mode: 'photo' }
    if (slug.includes('dishwasher')) return { src: '/images/service/dishwasher-service.webp', mode: 'photo' }
    if (slug.includes('oven') || slug.includes('range') || slug.includes('stove')) return { src: '/images/service/oven-stove-service.webp', mode: 'photo' }
    if (slug.includes('washer')) return { src: '/images/service/washer-dryer-service.webp', mode: 'photo' }
    if (slug.includes('dryer')) return { src: '/images/service/washer-dryer-stack.webp', mode: 'photo' }
    if (slug.includes('microwave')) return { src: '/images/service/microwave-service.webp', mode: 'photo' }
    if (slug.includes('freezer') || slug.includes('ice')) return { src: '/visuals/visual-freezer-ice.jpg', mode: 'graphic' }
    if (slug.includes('disposal')) return { src: '/images/service/garbage-disposal-service.webp', mode: 'photo' }
    if (slug.includes('installation')) return { src: '/images/service/appliance-installation-service.webp', mode: 'photo' }
    if (slug.includes('commercial')) return { src: '/visuals/visual-commercial.jpg', mode: 'graphic' }
    return { src: '/images/service/expert-team-banner.webp', mode: 'photo' }
  })()

  const pageHeading = (() => {
    if (pageModel.type === 'problem') return pageModel.problem.title
    if (pageModel.type === 'county') return `Appliance Repair in ${pageModel.county.name}`
    if (pageModel.type === 'city') return `Appliance Repair in ${pageModel.cityName}`
    if (pageModel.type === 'service-location') return `${pageModel.service.name} in ${pageModel.locationName}`
    if (pageModel.type === 'service') return `${pageModel.service.name} Near Me`
    return titleCase(seoSlug)
  })()

  const pageIntro = (() => {
    if (pageModel.type === 'problem') return pageModel.problem.summary
    if (pageModel.type === 'service-location') return pageModel.service.short
    if (pageModel.type === 'service') return pageModel.service.short
    return 'Top Speed Appliance provides reliable service across South Florida, Monday–Friday, 8 AM–7 PM.'
  })()

  // Services flagged with a partner (dryer vent cleaning → Cleanout Vents)
  // are presented as partner-handled: phone/partner CTAs only, no Top Speed
  // booking offer, no lead-capture booking form.
  const isPartnerService = Boolean(pageModel.service?.partner)

  return (
    <main id="main-content" tabindex="-1" className="seo-landing-page">
      <section className="seo-landing-header">
        <div className="seo-landing-breadcrumb">
          <Link to="/">Home</Link>
          <span className="seo-landing-breadcrumb-sep">/</span>
          <Link to="/service-areas">Service Areas</Link>
        </div>

        <h1 className="seo-landing-title">{pageHeading}</h1>
        <p className="seo-landing-subtitle">{pageIntro}</p>

        <div className="seo-landing-actions">
          {isPartnerService ? (
            <>
              <a className="cta-button primary-btn" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER} — Ask for Cleanout Vents</a>
              <Link className="cta-button secondary-btn" to="/dryer-repair">Dryer Repair by Top Speed</Link>
            </>
          ) : (
            <>
              <button type="button" className="cta-button primary-btn" onClick={openSpeedy}>Book Online</button>
              <a className="cta-button secondary-btn" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER}</a>
            </>
          )}
        </div>

        <figure className={`ts-poster ${banner.mode === 'graphic' ? 'ts-poster-graphic' : 'ts-poster-photo'}${posterCoverFor(banner.src) ? ' ts-band-poster' : ''}`}>
          <img src={banner.src} alt={pageHeading} />
          {/* Graphic banners (cities / freezer-ice / commercial posters)
              carry the baked wrong phone (954-931-7997) — cover each with
              its measured live overlay, public number (PT-667). */}
          {posterCoverFor(banner.src) && (
            <span className={posterCoverFor(banner.src)} aria-hidden="true">{POSTER_COVER_TEXT}</span>
          )}
        </figure>
      </section>

      <section className="seo-landing-body">
        <div className="seo-landing-grid">
          <article className="seo-landing-panel">
            {isPartnerService && (
              <div className="seo-landing-section">
                <h3 className="seo-landing-section-title">Handled by Our Vent Partner, Cleanout Vents</h3>
                <p className="seo-landing-text">
                  Dryer vent cleaning is not a Top Speed Appliance service. It is handled by Cleanout Vents, our
                  registered vent partner in the Top Speed Appliance Service Network. Call {BOOKING_CONFIG.PHONE_NUMBER} and
                  ask for Cleanout Vents. If your dryer itself needs repair — not heating, noisy, or shutting off
                  early — Top Speed can help, and we inspect the vent during every dryer repair.
                </p>
              </div>
            )}

            <h2 className="seo-landing-panel-title">What to Expect</h2>
            <p className="seo-landing-text">
              Top Speed Appliance serves Broward, Palm Beach, and Miami-Dade County with fast scheduling, clear communication, and professional repair.
              We work on major brands including {SEO_BRANDS.slice(0, 5).join(', ')} and more.
            </p>

            {pageModel.type === 'problem' && (
              <div className="seo-landing-section">
                <h3 className="seo-landing-section-title">Common Causes</h3>
                <ul className="seo-landing-list">
                  <li>Worn or failed components</li>
                  <li>Electrical or sensor issues</li>
                  <li>Airflow or ventilation problems</li>
                  <li>Normal wear and tear</li>
                </ul>

                <h3 className="seo-landing-section-title">Next Steps</h3>
                <p className="seo-landing-text">
                  If the problem persists, a professional diagnosis is the safest way to prevent further damage and reduce downtime.
                </p>
              </div>
            )}

            {pageModel.type === 'county' && countyCityLinks && (
              <div className="seo-landing-section">
                <h3 className="seo-landing-section-title">Cities in {pageModel.county.name}</h3>
                <div className="seo-landing-link-grid">
                  {countyCityLinks.map(item => (
                    <Link key={item.citySlug} className="seo-landing-link" to={`/${buildServiceLocationSlug('appliance-repair', item.citySlug)}`}>
                      Appliance Repair in {item.city}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {pageModel.type === 'city' && (
              <div className="seo-landing-section">
                <h3 className="seo-landing-section-title">Services Available</h3>
                <div className="seo-landing-link-grid">
                  {SEO_SERVICES.map(service => (
                    <Link key={service.slug} className="seo-landing-link" to={`/${buildServiceLocationSlug(service.slug, seoSlug)}`}>
                      {service.name} in {pageModel.cityName}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {pageModel.type === 'service-location' && serviceLocationLinks && (
              <div className="seo-landing-section">
                <h3 className="seo-landing-section-title">More Services in {pageModel.locationName}</h3>
                <div className="seo-landing-link-grid">
                  {serviceLocationLinks.map(link => (
                    <Link
                      key={link.to}
                      className={`seo-landing-link ${link.active ? 'active' : ''}`}
                      to={link.to}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="seo-landing-section">
              <h3 className="seo-landing-section-title">Popular Problem Searches</h3>
              <div className="seo-landing-link-grid">
                {SEO_PROBLEMS.map(problem => (
                  <Link key={problem.slug} className="seo-landing-link" to={`/${problem.slug}`}>
                    {problem.title}
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {isPartnerService ? (
            <aside className="seo-landing-panel">
              <h2 className="seo-landing-panel-title">Schedule Vent Cleaning</h2>
              <p className="seo-landing-text">
                Vent cleaning is scheduled directly with our partner — Top Speed does not book vent cleaning.
                Call {BOOKING_CONFIG.PHONE_NUMBER} and ask for Cleanout Vents.
              </p>
              <div className="seo-landing-actions">
                <a className="cta-button primary-btn" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER}</a>
              </div>
            </aside>
          ) : (
            <SeoLeadCaptureForm
              source="seo"
              contextLabel={leadContext}
              defaultIssue={leadDefaultIssue}
              defaultCity={leadDefaultCity}
              defaultAppliance={leadDefaultAppliance}
            />
          )}
        </div>
      </section>

      <section className="seo-landing-footer">
        <div className="seo-landing-footer-inner">
          {isPartnerService ? (
            <>
              <h2 className="seo-landing-footer-title">Need Dryer Vent Cleaning?</h2>
              <p className="seo-landing-footer-text">Vent cleaning is handled by Cleanout Vents, our registered vent partner in the Top Speed Appliance Service Network.</p>
              <div className="seo-landing-actions">
                <a className="cta-button primary-btn" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER} — Ask for Cleanout Vents</a>
                <Link className="cta-button secondary-btn" to="/dryer-repair">Dryer Repair by Top Speed</Link>
              </div>
            </>
          ) : (
            <>
              <h2 className="seo-landing-footer-title">Ready to Schedule?</h2>
              <p className="seo-landing-footer-text">Book online or call (844) 460-7038 to book your appointment.</p>
              <div className="seo-landing-actions">
                <button type="button" className="cta-button primary-btn" onClick={openSpeedy}>Book Online</button>
                <a className="cta-button secondary-btn" href={BOOKING_CONFIG.PHONE_LINK}>Call {BOOKING_CONFIG.PHONE_NUMBER}</a>
                <Link className="cta-button secondary-btn" to={withAttribution('/service-request', attrQs)}>Service Request Form</Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Ad placements (2026-12-18 "Everything"): one Ad Updates card
          + one live FlyStream rotation unit per SEO landing page. */}
      <AdSection>
        <TopsUpdatesSlot placement="home" layout="card" />
      </AdSection>
      <AdSection>
        <FlyRotationSlot />
      </AdSection>
    </main>
  )
}
