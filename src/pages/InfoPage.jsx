import React from 'react'
import '../styles/service-and-city-pages.css'
import { BOOKING_CONFIG } from '../config/bookingConfig'
import ServiceBookButton from '../components/ServiceBookButton'
import { SERVICE_OS_LINKS, openSpeedy } from '../lib/serviceOs'
import { posterCoverFor, POSTER_COVER_TEXT } from '../utils/posterCover'

const INFO_PAGES = {
  pricing: {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Top Speed Appliance $99 diagnostic — credited toward your repair',
    imageMode: 'poster',
    h1: 'Appliance Repair Pricing in South Florida',
    intro: 'Know what to expect before a technician arrives. Our pricing is quoted upfront, and you approve the price before any work begins.',
    sections: [
      {
        title: 'How Our Pricing Works',
        items: [
          'Service fee covers the technician visit and diagnosis',
          'Parts and labor are quoted before any work begins',
          'You approve every quote before we start',
          'Commercial and installation jobs are quoted after an assessment',
        ],
      },
      {
        title: 'The Rate Card',
        items: [
          'Residential diagnostic — $99, collected at booking and credited in full toward an approved repair (still due if you decline the repair)',
          'Residential repair labor — $210 flat',
          'Installation labor — priced by written quote after an assessment',
          'Property managers — $45 per-unit service call + $185 labor per unit',
          'Commercial — priced by written quote; the $99 diagnostic never applies to commercial work',
          'Parts and materials — priced separately in your written quote',
          'No work is ever done without your approved written quote',
        ],
      },
    ],
    faqs: [
      { question: 'Do I pay if I do not approve the repair?', answer: 'Yes — the $99 residential diagnostic is due even if you decline the repair. If you approve the repair, the full $99 is credited toward it, so you never pay it twice.' },
      { question: 'How much does a repair cost?', answer: 'Residential repair labor is $210 flat, plus any parts your appliance needs — parts are priced in the written quote you approve before work begins. Installation is priced by written quote after an assessment.' },
      { question: 'Is pricing the same for every appliance?', answer: 'Labor is flat by job type, not by appliance. What changes from job to job is the parts your appliance needs, and those are always quoted and approved in writing first.' },
    ],
  },
  warranty: {
    image: '/visuals/visual-fast-reliable.jpg',
    imageAlt: 'Top Speed Appliance — fast, reliable appliance repair',
    imageMode: 'poster',
    h1: 'Appliance Repair Warranty',
    intro: 'Every repair we complete is backed by a written warranty, so you know the work will hold up after the technician leaves.',
    sections: [
      {
        title: 'What Our Warranty Covers',
        items: [
          'Parts and labor on completed repairs',
          'Clear written terms provided with every job',
          'Support if the same problem returns after a covered repair',
        ],
      },
      {
        title: 'The 90-Day Warranty',
        items: [
          'Every completed repair is covered for 90 days — parts and labor',
          'If the same problem returns within 90 days, we come back and make it right',
          'Your warranty terms are written on your invoice',
          'Commercial repairs carry the warranty terms stated in the written quote',
        ],
      },
    ],
    faqs: [
      { question: 'How long does the warranty last?', answer: '90 days. Parts and labor on the completed repair are covered for 90 days from the day the repair is finished.' },
      { question: 'Does the warranty cover commercial repairs?', answer: 'Commercial repairs are covered under the warranty terms in the written quote you approve before work begins.' },
    ],
  },
  reviews: {
    image: '/images/site/about-technician.webp',
    imageAlt: 'Top Speed Appliance technician',
    h1: 'Customer Reviews for Top Speed Appliance',
    intro: 'Top Speed Appliance serves South Florida homes and businesses for repair, installation, and commercial service.',
    sections: [
      {
        title: 'Why Customers Choose Us',
        items: [
          'Technicians across all major appliance brands',
          'Upfront quotes before any work begins',
          'Same-day service available in most areas',
        ],
      },
    ],
    faqs: [],
  },
  'appliance-repair': {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Top Speed Appliance repair services in South Florida',
    imageMode: 'poster',
    h1: 'Appliance Repair Services in South Florida',
    intro: 'Every appliance we repair, one standard: a $99 diagnostic credited toward your repair, flat $210 labor, written quotes before work, and a 90-day warranty.',
    sections: [
      {
        title: 'Repair Services',
        links: [
          { label: 'Refrigerator Repair', href: '/refrigerator-repair' },
          { label: 'Washer Repair', href: '/washer-repair' },
          { label: 'Dryer Repair', href: '/dryer-repair' },
          { label: 'Dishwasher Repair', href: '/dishwasher-repair' },
          { label: 'Oven & Stove Repair', href: '/oven-stove-repair' },
          { label: 'Microwave Repair', href: '/microwave-repair' },
          { label: 'Garbage Disposal Repair', href: '/garbage-disposal-repair' },
          { label: 'Wine Cooler Repair', href: '/wine-cooler-repair' },
          { label: 'Commercial Appliance Repair', href: '/commercial-appliance-repair' },
          { label: 'Appliance Installation', href: '/appliance-installation' },
        ],
      },
      {
        title: 'How It Works',
        items: [
          'Book in about a minute — online, by phone, or through Speedy AI',
          'A Service Setter confirms every booking personally',
          'Track your technician live with Track My Tech',
          'Approve the written quote — only then does the repair start',
        ],
      },
    ],
    faqs: [
      { question: 'How much is the diagnostic?', answer: 'Residential diagnosis is $99, credited in full toward your approved repair (and due if you decide not to repair). Commercial work is priced by written quote.' },
      { question: 'Where do you repair?', answer: 'Across 65 cities in Broward, Palm Beach and Miami-Dade — see our Service Locations.' },
    ],
  },
  locations: {
    image: '/visuals/visual-cities.webp',
    imageAlt: 'Top Speed Appliance service locations across South Florida',
    imageMode: 'poster',
    h1: 'Service Locations',
    intro: 'Top Speed Appliance serves 65 cities across Broward, Palm Beach and Miami-Dade. Our featured city pages are below — the full directory covers every community we run in.',
    sections: [
      {
        title: 'Featured City Pages',
        links: [
          { label: 'Appliance Repair in Fort Lauderdale', href: '/appliance-repair-fort-lauderdale' },
          { label: 'Appliance Repair in Hollywood, FL', href: '/appliance-repair-hollywood-fl' },
          { label: 'Appliance Repair in Plantation, FL', href: '/appliance-repair-plantation-fl' },
          { label: 'Appliance Repair in Pembroke Pines, FL', href: '/appliance-repair-pembroke-pines-fl' },
          { label: 'Refrigerator Repair in Miami, FL', href: '/refrigerator-repair-miami-fl' },
          { label: 'Appliance Repair in Boca Raton, FL', href: '/appliance-repair-boca-raton' },
          { label: 'Appliance Repair in West Palm Beach, FL', href: '/refrigerator-repair-west-palm-beach-fl' },
          { label: 'All Service Areas', href: '/service-areas' },
          { label: 'Service Directory', href: '/service-directory' },
        ],
      },
      {
        title: 'One Standard, Every City',
        items: [
          '$99 diagnostic credited toward your approved repair',
          'Flat $210 residential labor — parts quoted in writing first',
          '90-day warranty on parts and labor',
          'Mon–Fri 8am–7pm, with live technician tracking on every job',
        ],
      },
    ],
    faqs: [],
  },
  'schedule-service': {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Schedule appliance repair service with Top Speed Appliance',
    imageMode: 'poster',
    h1: 'Schedule Service',
    intro: 'Book a technician in about a minute — online, by phone, or through Speedy AI. Service runs Mon–Fri, 8am–7pm.',
    sections: [
      {
        title: 'How Scheduling Works',
        items: [
          'Tell us the appliance and the problem — or let Speedy AI work it out from your description or a photo',
          'Your $99 diagnostic is collected at booking and credited toward the approved repair',
          'A Service Setter confirms your booking and dispatches the right technician',
          'Track My Tech follows your technician to your door',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Book Service Online', href: '/book' },
          { label: 'Ask Speedy AI', href: '/ask-speedy' },
          { label: 'Tell Speedy AI', href: '/tell-speedy' },
          { label: 'Track My Tech', href: '/track' },
        ],
      },
    ],
    faqs: [],
  },
  'request-a-quote': {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Request a written quote from Top Speed Appliance',
    imageMode: 'poster',
    h1: 'Request a Quote',
    intro: 'Commercial accounts, property portfolios and larger jobs are priced by written quote — always before work begins. No work ever starts without your approved written quote.',
    sections: [
      {
        title: 'Quotes for Bigger Work',
        items: [
          'Commercial kitchens and facilities — priced by written quote after a site diagnostic',
          'Property managers — $45 per-unit service call + $185 labor per unit',
          'Homeowners — your quote comes free with the $99 diagnostic, credited toward the repair when you approve it',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Commercial Appliance Repair', href: '/commercial-appliance-repair' },
          { label: 'Commercial Booking', href: '/commercial-booking' },
          { label: 'Schedule a Residential Diagnostic', href: '/schedule-service' },
          { label: 'Pricing', href: '/pricing' },
        ],
      },
    ],
    faqs: [],
  },
  faqs: {
    image: '/visuals/visual-fast-reliable.jpg',
    imageAlt: 'Top Speed Appliance — frequently asked questions',
    imageMode: 'poster',
    h1: 'Frequently Asked Questions',
    intro: 'Straight answers on pricing, warranty, hours, areas and how booking works at Top Speed Appliance.',
    sections: [],
    faqs: [
      { question: 'How much does appliance repair cost?', answer: 'Residential diagnosis is $99, credited in full toward your approved repair (and due if you decide not to repair). Approved repairs run at a flat $210 labor rate, with parts quoted in writing before work begins.' },
      { question: 'What are your hours?', answer: 'We book and run service Monday to Friday, 8am to 7pm. You can book online or ask Speedy AI any time.' },
      { question: 'What warranty do I get?', answer: 'Every repair carries a 90-day warranty on parts and labor.' },
      { question: 'Which areas do you serve?', answer: '65 cities across Broward, Palm Beach and Miami-Dade counties — Fort Lauderdale, Miami, Hollywood, Plantation, Davie, Boca Raton, West Palm Beach and many more.' },
      { question: 'How do I book?', answer: 'Book online in about a minute, call (844) 460-7038, or ask Speedy AI. A Service Setter confirms every booking.' },
      { question: 'Can I track my technician?', answer: 'Yes. Track My Tech follows your job live: booking confirmed, technician en route, diagnosis, your quote, the repair and completion — including return visits when a part is ordered.' },
      { question: 'Do you repair commercial appliances?', answer: 'Yes — commercial work is priced by written quote after a site diagnostic. No commercial work ever starts without your approved quote.' },
      { question: 'What is Turbo Search?', answer: 'Turbo Search is Top Speed’s own search engine — it searches our services, live listings, the shop and the web, with Speedy AI recommendations.' },
      { question: 'What is Speedy AI?', answer: 'Speedy is our AI assistant. Ask Speedy questions any time, or Tell Speedy what your appliance is doing — even with a photo — and it will guide the diagnosis and booking.' },
      { question: 'Do you install appliances?', answer: 'Yes — appliance installation is a standard service, quoted upfront before work begins.' },
    ],
  },
  'about-us': {
    image: '/images/site/about-technician.webp',
    imageAlt: 'About Top Speed Appliance LLC',
    h1: 'About Us',
    intro: 'Top Speed Appliance LLC is a Fort Lauderdale appliance service company serving homes, businesses and property portfolios across Broward, Palm Beach and Miami-Dade.',
    sections: [
      {
        title: 'The Company',
        items: [
          'We repair, install and maintain the appliances South Florida runs on',
          'Every job runs on the Top Speed Service OS — booking, dispatch, live tracking, quotes and warranties in one system',
          'Written quotes before work, flat residential labor, and a 90-day warranty',
          '"The Faster, The Better." — speed with discipline: fast response, careful diagnosis, no shortcuts',
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Appliance Repair Services', href: '/appliance-repair' },
          { label: 'Our Technicians', href: '/our-technicians' },
          { label: 'Reviews', href: '/reviews' },
          { label: 'Contact Us', href: '/contact-us' },
        ],
      },
    ],
    faqs: [],
  },
  'contact-us': {
    image: '/visuals/visual-fast-reliable.jpg',
    imageAlt: 'Contact Top Speed Appliance',
    imageMode: 'poster',
    h1: 'Contact Us',
    intro: 'The fastest way to reach us is the way that suits you — call, book online, or ask Speedy. Mon–Fri, 8am–7pm.',
    sections: [
      {
        title: 'Ways to Reach Us',
        items: [
          'Call (844) 460-7038 — a real Service Setter answers booking calls, Mon–Fri 8am–7pm',
          'Email service@topspeedappliance.net',
          'Book online in about a minute — we confirm every booking personally',
          'We are a service-area business — our technicians come to you across 65 tri-county cities; there is no walk-in storefront',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Schedule Service', href: '/schedule-service' },
          { label: 'Ask Speedy AI', href: '/ask-speedy' },
          { label: 'Service Locations', href: '/locations' },
        ],
      },
    ],
    faqs: [],
  },
  'our-technicians': {
    image: '/images/site/about-technician.webp',
    imageAlt: 'Top Speed Appliance technicians',
    h1: 'Our Technicians',
    intro: 'Uniformed — and tracked live to your door on every job.',
    sections: [
      {
        title: 'The Team',
        items: [
          'Company technicians in Speed King uniforms: diagnose carefully, quote in writing, repair once',
          'A vetted provider network across the tri-county area — same quotes, same tracking, same warranty',
          'Service Setters confirm every booking and match the right technician to your job',
          'Every technician is tracked live through Track My Tech',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Schedule Service', href: '/schedule-service' },
          { label: 'Track My Tech', href: '/track' },
          { label: 'Join the Network', href: '/network' },
        ],
      },
    ],
    faqs: [],
  },
  'turbo-search': {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Turbo Search — Top Speed’s search engine',
    imageMode: 'poster',
    h1: 'Turbo Search',
    intro: 'Turbo Search is Top Speed’s own search engine, powered by Speedy AI. Tap the Turbo Search button on this page and search our services, live listings, the shop and the web.',
    sections: [
      {
        title: 'What Turbo Search Does',
        items: [
          'Searches Top Speed services, the live service listings, the used-appliance shop and the open web in one place',
          'Florida-wide discovery — real local providers statewide, with the Top Speed network pinned first and true distances shown',
          'Speedy AI lines up the best next step for every search',
          'Top Speed repair service covers 65 cities across Broward, Palm Beach and Miami-Dade',
        ],
      },
      {
        title: 'Explore',
        links: [
          { label: 'Live Service Listings', href: 'https://topspeedserviceos.com/listings' },
          { label: 'Appliance Repair Services', href: '/appliance-repair' },
          { label: 'Service Locations', href: '/locations' },
        ],
      },
    ],
    faqs: [],
  },
  'ask-speedy': {
    image: '/visuals/visual-fast-reliable.jpg',
    imageAlt: 'Ask Speedy AI — Top Speed’s AI assistant',
    imageMode: 'poster',
    h1: 'Ask Speedy AI',
    intro: 'Speedy is Top Speed’s AI assistant — ask it anything about appliance repair, any time. Tap Ask Speedy on this page to start.',
    sections: [
      {
        title: 'Ask Speedy Anything',
        items: [
          'Ask about a problem — "My fridge is warm but the freezer is cold" — Speedy explains the likely causes and the right service',
          'Ask about price — Speedy quotes the standard rate card on the spot',
          'Ask to book — Speedy walks you through booking and confirms the details with you before anything is sent',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Tell Speedy AI', href: '/tell-speedy' },
          { label: 'Schedule Service', href: '/schedule-service' },
          { label: 'Turbo Search', href: '/turbo-search' },
        ],
      },
    ],
    faqs: [],
  },
  'tell-speedy': {
    image: '/visuals/visual-diagnostic.webp',
    imageAlt: 'Tell Speedy AI what your appliance is doing',
    imageMode: 'poster',
    h1: 'Tell Speedy AI',
    intro: 'Describe the symptom — or show Speedy a photo — and get the diagnosis path before you book.',
    sections: [
      {
        title: 'How It Works',
        items: [
          'Describe it in plain words — "The washer fills but will not spin, and it hums" is enough',
          'Show it — a photo of the appliance, the error code or the leak helps Speedy narrow the fault',
          'Get the path — Speedy names the likely fault, the service to book and what it costs',
        ],
      },
      {
        title: 'Start Here',
        links: [
          { label: 'Ask Speedy AI', href: '/ask-speedy' },
          { label: 'Appliance Repair Services', href: '/appliance-repair' },
          { label: 'Schedule Service', href: '/schedule-service' },
        ],
      },
    ],
    faqs: [],
  },
}

function InfoPage({ page }) {
  const config = INFO_PAGES[page]
  // Carrier posters (cities / diagnostic / fast-reliable configs) carry
  // the baked wrong phone — cover with the measured live overlay (PT-667).
  const cover = posterCoverFor(config.image)

  return (
    <div className="service-page">
      {config.image && (
        <figure className={`ts-poster ${config.imageMode === 'poster' ? 'ts-poster-graphic' : 'ts-poster-photo'}${cover ? ' ts-band-poster' : ''}`}>
          <img src={config.image} alt={config.imageAlt} />
          {cover && (
            <span className={cover} aria-hidden="true">{POSTER_COVER_TEXT}</span>
          )}
        </figure>
      )}
      <section className="service-hero">
        <div className="service-hero-content">
          <h1>{config.h1}</h1>
          <p className="service-intro">{config.intro}</p>
          <BookingButtons source={page} />
        </div>
      </section>

      {config.sections.map((section) => (
        <section key={section.title} className="service-section">
          <h2>{section.title}</h2>
          {section.items && section.items.length > 0 && (
            <ul className="benefits-list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {section.links && section.links.length > 0 && (
            <ul className="benefits-list">
              {section.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {page === 'reviews' && (
        <section className="service-section">
          <h2>Reviews Live in the Local OS Reviews Engine</h2>
          <p>
            Every completed job fires an automatic review request inside the Service OS,
            routed to Google — reviews land on the Google Business Profile, where future
            customers and Google both see them. We don't host a copy here; the reviews
            engine in Top Speed Local OS is where the loop is tracked.
          </p>
          <p style={{ marginTop: 14 }}>
            <a
              className="cta-button cta-primary"
              href={SERVICE_OS_LINKS.localReviews}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the Reviews Engine
            </a>
          </p>
        </section>
      )}

      {config.faqs.length > 0 && (
        <section className="service-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {config.faqs.map((faq) => (
              <div key={faq.question} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="service-final-cta">
        <h2>Ready to Book?</h2>
        <p>Book online or call {BOOKING_CONFIG.PHONE_NUMBER}.</p>
        <BookingButtons source={page} />
      </section>
    </div>
  )
}

function BookingButtons({ source }) {
  return (
    <div className="service-ctas">
      <button
        type="button"
        className="cta-button cta-primary"
        onClick={openSpeedy}
      >
        Book Online with Speedy
      </button>
      <ServiceBookButton source={source} className="cta-button cta-primary" />
      <a href={BOOKING_CONFIG.PHONE_LINK} className="cta-button cta-secondary">
        Call to Book: {BOOKING_CONFIG.PHONE_NUMBER}
      </a>
    </div>
  )
}

export default InfoPage
