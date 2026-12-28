import { LOCATION_SERVICE_PAGES } from './locationServicePages'
import {
  SEO_CITIES_BY_COUNTY,
  SEO_COUNTIES,
  SEO_PROBLEMS,
  SEO_SERVICES,
  getAllCities,
  getCitySlug,
} from './seoLeadData'
import { blogPosts } from './blogData'
import { BOOKING_CONFIG } from '../config/bookingConfig'

// The site is served on the www host (the bare domain redirects to www), so
// every canonical URL must be built on www — a bare-domain canonical points
// outside the www Search Console property and reads as an alternate page.
export const SITE_URL = 'https://www.topspeedappliance.net'

const HOME_META = {
  title: 'Appliance Repair Tips & Guides | Top Speed Appliance',
  description: 'Repair guides, maintenance tips, and honest advice for South Florida homeowners — refrigerators, washers, dryers, ovens, and dishwashers — from Top Speed Appliance.',
}

// Location + service landing pages (LocationServicePage). Their runtime head
// is set by the component's useSeo call, so the prerender entries below reuse
// the component's exact title/description strings — prerendering only makes
// the served HTML carry the same head (and the page's own canonical) instead
// of the homepage shell's.
const LOCATION_PAGE_META = Object.fromEntries(
  LOCATION_SERVICE_PAGES.map((entry) => [
    entry.canonicalPath,
    {
      title: `${entry.serviceName} in ${entry.cityName} FL | Top Speed Appliance`,
      description: `${entry.serviceName} in ${entry.cityName} from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — call (844) 460-7038.`,
    },
  ])
)

// City pages (CityPage). Same approach: the exact seoTitle/metaDescription
// strings the component applies at runtime, keyed by route path.
const CITY_PAGE_META = {
  '/super-fly-stream-network': {
    title: 'Super Fly Stream Network | Top Speed Appliance',
    description: 'The Super Fly Stream Network: live sponsored video, display and native advertising on both sides of the stream, with Top Speed Appliance booking one click away.',
  },
  '/appliance-repair-fort-lauderdale': {
    title: 'Appliance Repair in Fort Lauderdale, FL | Top Speed Appliance',
    description: 'Appliance repair in Fort Lauderdale from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-hollywood-fl': {
    title: 'Appliance Repair in Hollywood, FL | Top Speed Appliance',
    description: 'Appliance repair in Hollywood from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-plantation-fl': {
    title: 'Appliance Repair in Plantation, FL | Top Speed Appliance',
    description: 'Appliance repair in Plantation from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-pembroke-pines-fl': {
    title: 'Appliance Repair in Pembroke Pines, FL | Top Speed Appliance',
    description: 'Appliance repair in Pembroke Pines from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-delray-beach-fl': {
    title: 'Appliance Repair in Delray Beach, FL | Top Speed Appliance',
    description: 'Appliance repair in Delray Beach from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-boynton-beach-fl': {
    title: 'Appliance Repair in Boynton Beach, FL | Top Speed Appliance',
    description: 'Appliance repair in Boynton Beach from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-jupiter-fl': {
    title: 'Appliance Repair in Jupiter, FL | Top Speed Appliance',
    description: 'Appliance repair in Jupiter from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
  '/appliance-repair-palm-beach-gardens-fl': {
    title: 'Appliance Repair in Palm Beach Gardens, FL | Top Speed Appliance',
    description: 'Appliance repair in Palm Beach Gardens from Top Speed Appliance: washer, dryer, refrigerator & oven repair. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm.',
  },
}

// SEO landing pages (SeoLandingPage, /:seoSlug) and blog posts (BlogPost,
// /blog/:slug). APR-20261214-044: these registries were never prerendered, so
// every one of those routes served the homepage shell with canonical "/" and
// Google filed them as duplicates without a user-selected canonical. Entries
// reuse the exact title/description strings the components apply at runtime
// (SeoLandingPage seo useMemo / BlogPost effect), so prerendering only makes
// the served HTML carry the same head plus the page's own canonical. Adding
// them to PAGE_META also makes the global PageMeta effect agree with the
// components instead of overwriting their head with the home fallback.
const SEO_PAGE_META = {}
for (const problem of SEO_PROBLEMS) {
  SEO_PAGE_META[`/${problem.slug}`] = {
    title: `${problem.title} | Top Speed Appliance`,
    description: `${problem.summary} Top Speed Appliance provides appliance repair across Broward, Palm Beach, and Miami-Dade. Call ${BOOKING_CONFIG.PHONE_NUMBER}.`,
  }
}
for (const county of SEO_COUNTIES) {
  SEO_PAGE_META[`/${county.slug}`] = {
    title: `Appliance Repair in ${county.name} | Top Speed Appliance`,
    description: `Need appliance repair in ${county.name}? Book online or call ${BOOKING_CONFIG.PHONE_NUMBER} — appointments Monday–Friday, 8 AM–7 PM.`,
  }
}
for (const cityName of getAllCities()) {
  const county = SEO_COUNTIES.find((c) => (SEO_CITIES_BY_COUNTY[c.slug] || []).includes(cityName))
  SEO_PAGE_META[`/${getCitySlug(cityName)}`] = {
    title: `Appliance Repair in ${cityName} FL | Top Speed Appliance`,
    description: `Looking for appliance repair in ${cityName}? We serve ${county ? county.name : 'South Florida'} with appointments Monday–Friday, 8 AM–7 PM. Call ${BOOKING_CONFIG.PHONE_NUMBER} or book online.`,
  }
}
const SEO_AREAS = [
  ...getAllCities().map((cityName) => ({ slug: getCitySlug(cityName), label: `${cityName} FL` })),
  ...SEO_COUNTIES.map((county) => ({ slug: county.slug, label: county.name })),
]
for (const service of SEO_SERVICES) {
  for (const area of SEO_AREAS) {
    SEO_PAGE_META[`/${service.slug}-${area.slug}`] = {
      title: `${service.name} in ${area.label} | Top Speed Appliance`,
      description: service.partner
        ? `${service.short} Serving ${area.label}.`
        : `${service.short} Serving ${area.label}. Call ${BOOKING_CONFIG.PHONE_NUMBER} or book online with Top Speed Appliance.`,
    }
  }
}

const BLOG_PAGE_META = Object.fromEntries(
  blogPosts.map((post) => [
    `/blog/${post.slug}`,
    {
      title: `${post.title} | Top Speed Appliance Blog`,
      description: post.excerpt,
    },
  ])
)

// Explicit entries below win over the generated registry entries on overlap
// (e.g. the CityPage /appliance-repair-fort-lauderdale).
const STATIC_PAGE_META = {
  '/': HOME_META,
  '/service-areas': {
    title: 'Appliance Repair Service Areas in South Florida | Top Speed Appliance',
    description: 'Top Speed Appliance serves 65 cities across Broward, Miami-Dade and Palm Beach for refrigerator, washer, dryer, oven, and dishwasher repair. See every city we serve.',
  },
  '/service-request': {
    title: 'Request Appliance Repair Service | Top Speed Appliance',
    description: 'Request appliance repair in South Florida. Tell us your appliance and issue, and our team will follow up.',
  },
  '/book': {
    title: 'Book Appliance Repair Service | Top Speed Appliance',
    description: 'Book appliance repair in South Florida two ways: the Top Speed web form, or Smart AI booking by Speedy. $99 residential diagnostic credited toward your repair. Mon–Fri 8am–7pm.',
  },
  '/track': {
    title: 'Track My Tech — Live Job Tracking | Top Speed Appliance',
    description: 'Follow your appliance repair live through all eight stages, from request received to repair completed — with a live map when your technician is en route.',
  },
  '/refer': {
    title: 'Refer & Earn — ApplianceReferral by Top Speed | Top Speed Appliance',
    description: 'Share your Top Speed referral code: your friend gets $25 off their first eligible repair, and you earn service credit — $25 per completed referral, rising to $35 and $50, plus milestone bonuses. Businesses and property managers refer on the partner track, same terms.',
  },
  '/homeownersaccounts': {
    title: 'Homeowner Accounts — Appliance Connect | Top Speed Appliance',
    description: 'Open a free Top Speed homeowner account in Appliance Connect: book any of the 9 services, track your tech live, keep every receipt, and earn referral rewards. $99 diagnostic credited toward your approved repair.',
  },
  '/propertymanagersaccounts': {
    title: 'Property Manager Accounts — Appliance Connect Pro | Top Speed Appliance',
    description: 'One free Appliance Connect Pro account for every unit you manage: $45 per-unit service call, $185 flat labor per unit, live tracking and per-property invoices across 65 cities.',
  },
  '/topspeedcommercialaccounts': {
    title: 'Top Speed Commercial Accounts | Top Speed Appliance',
    description: 'Open a Top Speed commercial account for restaurants, laundromats and facilities: commercial appliance repair priced by written quote, dispatched through Service Setters, backed by a 90-day warranty.',
  },
  '/applianceprocommercialaccounts': {
    title: 'Appliance Pro Commercial Accounts | Top Speed Appliance',
    description: 'Appliance Pro is the commercial-only portal of Top Speed Appliance: jobs, written quotes, invoices and partner referrals for businesses, on the single Service OS.',
  },
  '/commercial-booking': {
    title: 'Book Commercial Appliance Service | Top Speed Appliance',
    description: 'Book commercial appliance repair for restaurants, hotels, laundromats and facilities: one business form straight to Service Setters, priority dispatch for down equipment, custom written quotes and maintenance plans. Mon–Fri 8am–7pm.',
  },
  '/account': {
    title: 'Your Top Speed Account — Appliance Connect | Top Speed Appliance',
    description: 'One account for your whole home: sign in to the Top Speed Service OS for your appliance garage, service history, offers and referrals.',
  },
  '/media-os': {
    title: 'Media OS — Top Speed 360 | Top Speed Appliance',
    description: 'Top Speed 360 is the media company built on the Service OS: repair know-how, local stories, live demonstrations and The Fast Lane newsletter. Now in design.',
  },
  '/brands': {
    title: 'Appliance Brands We Repair | Top Speed Appliance',
    description: 'Appliance repair for Samsung, LG, GE, Whirlpool, Bosch, Sub-Zero, Miele, and more in South Florida. $99 diagnostic credited toward your repair. Book online or by email.',
  },
  '/pricing': {
    title: 'Appliance Repair Pricing in South Florida | Top Speed Appliance',
    description: 'Appliance repair pricing in South Florida: $99 diagnostic credited toward your repair, $210 flat labor, parts separate — quoted upfront, and you approve the price before any work begins.',
  },
  '/warranty': {
    title: 'Appliance Repair Warranty | Top Speed Appliance',
    description: 'Every Top Speed Appliance repair in South Florida is backed by a 90-day parts & labor warranty. Book online or call 844-460-7038 to schedule your visit.',
  },
  '/reviews': {
    title: 'Customer Reviews | Top Speed Appliance',
    description: 'Top Speed Appliance serves South Florida homes and businesses for appliance repair, installation, and commercial service — $99 diagnostic credited toward repair, 90-day warranty, Mon–Fri 8am–7pm.',
  },
  '/appliance-repair': {
    title: 'Appliance Repair Services | Top Speed Appliance',
    description: 'Appliance repair services in South Florida: refrigerator, washer, dryer, dishwasher, oven and commercial repair. $99 diagnostic credited, $210 flat labor, 90-day warranty.',
  },
  '/locations': {
    title: 'Service Locations | Top Speed Appliance',
    description: 'Top Speed Appliance service locations: 65 cities across Broward, Palm Beach & Miami-Dade, Florida — appliance repair, installation and commercial service.',
  },
  '/schedule-service': {
    title: 'Schedule Service | Top Speed Appliance',
    description: 'Schedule appliance repair service online in a minute — pick your service and window, track your technician live. Mon–Fri 8am–7pm, (844) 460-7038.',
  },
  '/request-a-quote': {
    title: 'Request a Quote | Top Speed Appliance',
    description: 'Request a written quote for commercial appliance work, property portfolios and large jobs — no work ever starts without your approved written quote.',
  },
  '/faqs': {
    title: 'FAQs | Top Speed Appliance',
    description: 'Frequently asked questions about Top Speed Appliance repair: pricing, the $99 diagnostic, warranty, hours, service areas, booking and tracking.',
  },
  '/about-us': {
    title: 'About Us | Top Speed Appliance',
    description: 'About Top Speed Appliance LLC — Fort Lauderdale’s appliance repair, service and installation company. "The Faster, The Better."',
  },
  '/contact-us': {
    title: 'Contact Us | Top Speed Appliance',
    description: 'Contact Top Speed Appliance: call (844) 460-7038, book online, or ask Speedy AI — Mon–Fri 8am–7pm across Broward, Palm Beach & Miami-Dade.',
  },
  '/our-technicians': {
    title: 'Our Technicians | Top Speed Appliance',
    description: 'Meet the Top Speed Appliance technicians: company techs and a vetted provider network — uniformed, tracked live, warranty-backed.',
  },
  '/turbo-search': {
    title: 'Turbo Search | Top Speed Appliance',
    description: 'Turbo Search — Top Speed’s own search engine, powered by Speedy AI. Search services, live listings, the shop and the web across Florida.',
  },
  '/ask-speedy': {
    title: 'Ask Speedy AI | Top Speed Appliance',
    description: 'Ask Speedy AI anything about appliance repair — symptoms, pricing, booking and tracking. Speedy answers instantly, any time.',
  },
  '/tell-speedy': {
    title: 'Tell Speedy AI | Top Speed Appliance',
    description: 'Tell Speedy AI what your appliance is doing — describe the symptom or share a photo, and Speedy guides the diagnosis and the booking.',
  },
  '/blog': {
    title: 'Appliance Repair Tips and Guides | Top Speed Appliance',
    description: 'Appliance maintenance tips and repair guides from the Top Speed Appliance team.',
  },
  '/privacy': {
    title: 'Privacy Policy | Top Speed Appliance',
    description: 'How Top Speed Appliance collects, uses, and protects your information.',
  },
  '/refrigerator-repair': {
    title: 'Refrigerator Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Refrigerator repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/washer-repair': {
    title: 'Washer Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Washer repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/dryer-repair': {
    title: 'Dryer Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Dryer repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/dishwasher-repair': {
    title: 'Dishwasher Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Dishwasher repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/oven-stove-repair': {
    title: 'Oven and Range Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Oven and range repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/microwave-repair': {
    title: 'Microwave Repair Near Me in South Florida | Top Speed Appliance',
    description: 'Microwave repair in South Florida from Top Speed Appliance. $99 diagnostic credited toward your repair, $210 flat labor, 90-day warranty. Mon–Fri 8am–7pm — book online or call 844-460-7038.',
  },
  '/commercial-appliance-repair': {
    title: 'Commercial Appliance Repair in South Florida | Top Speed Appliance',
    description: 'Commercial appliance repair in South Florida for restaurants, hotels, laundromats and facilities. Priced by written quote, priority dispatch for down equipment, 90-day warranty. Mon–Fri 8am–7pm — call 844-460-7038.',
  },
  '/appliance-installation': {
    title: 'Appliance Installation in South Florida | Top Speed Appliance',
    description: 'Appliance installation in South Florida from Top Speed Appliance. Installation is quoted upfront before work begins, backed by a 90-day warranty. Mon–Fri 8am–7pm — call 844-460-7038 to schedule.',
  },
  ...LOCATION_PAGE_META,
  ...CITY_PAGE_META,
}

const PAGE_META = { ...SEO_PAGE_META, ...BLOG_PAGE_META, ...STATIC_PAGE_META }

// Extra explicit routes prerendered with the fallback (home) meta. Their
// runtime head comes from the global PageMeta fallback today, so prerendering
// changes only their canonical (own URL on www) and gives them a real SSR
// body instead of the homepage shell — titles/descriptions stay as they are.
const EXTRA_PRERENDER_PATHS = [
  '/garbage-disposal-repair',
  '/wine-cooler-repair',
  '/home-appliance-repair',
  '/commercial-refrigeration-repair',
  '/commercial-cooking-equipment-repair',
  '/commercial-dishwasher-repair',
  '/commercial-laundry-repair',
  '/washer-dryer-installation',
  '/refrigerator-installation',
  '/range-oven-installation',
  '/dishwasher-installation',
  '/microwave-installation',
  '/service-directory',
  '/network',
]

export const PRERENDER_PATHS = [...new Set([...Object.keys(PAGE_META), ...EXTRA_PRERENDER_PATHS])]

export function getPageMeta(path) {
  return PAGE_META[path] ?? HOME_META
}
