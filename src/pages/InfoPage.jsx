import React from 'react'
import '../styles/service-and-city-pages.css'
import { BOOKING_CONFIG } from '../config/bookingConfig'
import ServiceBookButton from '../components/ServiceBookButton'
import { SERVICE_OS_LINKS, openSpeedy } from '../lib/serviceOs'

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
          'Installation labor — $150 flat',
          'Property managers — $45 per-unit service call + $185 labor per unit',
          'Commercial — priced by written quote; the $99 diagnostic never applies to commercial work',
          'Parts and materials — priced separately in your written quote',
          'No work is ever done without your approved written quote',
        ],
      },
    ],
    faqs: [
      { question: 'Do I pay if I do not approve the repair?', answer: 'Yes — the $99 residential diagnostic is due even if you decline the repair. If you approve the repair, the full $99 is credited toward it, so you never pay it twice.' },
      { question: 'How much does a repair cost?', answer: 'Residential repair labor is $210 flat, plus any parts your appliance needs — parts are priced in the written quote you approve before work begins. Installation labor is $150 flat.' },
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
          'Certified technicians across all major appliance brands',
          'Upfront quotes before any work begins',
          'Same-day service available in most areas',
        ],
      },
    ],
    faqs: [],
  },
}

function InfoPage({ page }) {
  const config = INFO_PAGES[page]

  return (
    <div className="service-page">
      {config.image && (
        <figure className={`ts-poster ${config.imageMode === 'poster' ? 'ts-poster-graphic' : 'ts-poster-photo'}`}>
          <img src={config.image} alt={config.imageAlt} />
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
          <ul className="benefits-list">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
