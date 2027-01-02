import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShieldBadge } from './RacingMotifs'

function Footer() {
  // PT-911 (Ramone 2027-01-01): Super Fly Stream Network in the .NET footer.
  // Satellite embed pattern from the flagship's super-fly-embed.js header:
  // mount <div data-ts-superfly> + the absolute flagship script URL.
  useEffect(() => {
    if (document.querySelector('script[data-ts-superfly-embed]')) return
    const s = document.createElement('script')
    s.src = 'https://topspeedserviceos.com/shared/super-fly-embed.js'
    s.defer = true
    s.setAttribute('data-ts-superfly-embed', '1')
    document.body.appendChild(s)
  }, [])

  return (
    <footer className="footer footer-os">
      <div className="os-checker ts-checker-band" aria-hidden="true" />
      <a
        href="https://topspeedserviceos.com/advertise"
        target="_blank"
        rel="noopener noreferrer"
        className="os-ad-strip"
      >
        YOUR BUSINESS HERE — Advertise on Top Speed
      </a>
      <div className="footer-brand">
        <img src="/visuals/logo-lockup-a.webp" alt="Top Speed Appliance" loading="lazy" decoding="async" />
        <p className="ts-footer-brand-line">
          <span className="ts-footer-shield" aria-hidden="true"><ShieldBadge size={30} /></span>
          Precision motorsport, applied to appliance repair.
        </p>
      </div>

      {/* PT-911 placement amendment (Ramone 2027-01-02): the Super Fly Stream
          Network band sits directly below the Top Speed mascot. */}
      <div className="os-superfly-band" style={{ maxWidth: 1000, margin: '22px auto 6px', padding: '0 16px', textAlign: 'center' }}>
        <p className="os-superfly-head" style={{ fontWeight: 800, letterSpacing: '.06em', marginBottom: 10 }}>SUPER FLY STREAM NETWORK</p>
        <div data-ts-superfly></div>
      </div>

      <p className="os-foot-nav">
        <a href="https://topspeedserviceos.com/os-hub" target="_blank" rel="noopener noreferrer">Staff sign-in</a>
      </p>
      <p className="os-foot-nav">
        <Link to="/#services">Services</Link> &nbsp;•&nbsp;{' '}
        <Link to="/commercial-appliance-repair">Commercial</Link> &nbsp;•&nbsp;{' '}
        <Link to="/pricing">Pricing</Link> &nbsp;•&nbsp;{' '}
        <Link to="/warranty">Warranty</Link> &nbsp;•&nbsp;{' '}
        <Link to="/service-areas">Service Areas</Link> &nbsp;•&nbsp;{' '}
        <Link to="/service-directory">Directory</Link> &nbsp;•&nbsp;{' '}
        <Link to="/blog">Blog</Link> &nbsp;•&nbsp;{' '}
        <Link to="/brands">Brands</Link> &nbsp;•&nbsp;{' '}
        <Link to="/account">Account</Link>
      </p>
      <p className="os-foot-contact"><a href="tel:+18444607038">(844) 460-7038</a> &nbsp;•&nbsp; <a href="mailto:service@topspeedappliance.net">service@topspeedappliance.net</a></p>
      <p>© {new Date().getFullYear()} Top Speed Appliance LLC — The Faster, The Better.</p>
      <p>Fast • Reliable • Professional</p>
      <p>Service-area business — repairs at your location across 65 cities in Broward, Palm Beach &amp; Miami-Dade.</p>

      <div className="os-footer-cols" style={{ maxWidth: 1000, margin: '18px auto 4px', padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 18, textAlign: 'left' }}>
        <div>
          <p className="os-footer-col-head" style={{ fontWeight: 700, marginBottom: 8 }}>Repair Services</p>
          <Link to="/appliance-repair" style={{ display: 'block', lineHeight: 1.9 }}>Appliance Repair</Link>
          <Link to="/refrigerator-repair" style={{ display: 'block', lineHeight: 1.9 }}>Refrigerator Repair</Link>
          <Link to="/washer-repair" style={{ display: 'block', lineHeight: 1.9 }}>Washer Repair</Link>
          <Link to="/dryer-repair" style={{ display: 'block', lineHeight: 1.9 }}>Dryer Repair</Link>
          <Link to="/dishwasher-repair" style={{ display: 'block', lineHeight: 1.9 }}>Dishwasher Repair</Link>
          <Link to="/oven-stove-repair" style={{ display: 'block', lineHeight: 1.9 }}>Oven &amp; Stove Repair</Link>
          <Link to="/commercial-appliance-repair" style={{ display: 'block', lineHeight: 1.9 }}>Commercial Appliance Repair</Link>
        </div>
        <div>
          <p className="os-footer-col-head" style={{ fontWeight: 700, marginBottom: 8 }}>Service Locations</p>
          <Link to="/appliance-repair-fort-lauderdale" style={{ display: 'block', lineHeight: 1.9 }}>Fort Lauderdale</Link>
          <Link to="/refrigerator-repair-miami-fl" style={{ display: 'block', lineHeight: 1.9 }}>Miami</Link>
          <Link to="/appliance-repair-hollywood-fl" style={{ display: 'block', lineHeight: 1.9 }}>Hollywood</Link>
          <Link to="/appliance-repair-plantation-fl" style={{ display: 'block', lineHeight: 1.9 }}>Plantation</Link>
          <Link to="/locations" style={{ display: 'block', lineHeight: 1.9 }}>All Locations</Link>
          <Link to="/service-areas" style={{ display: 'block', lineHeight: 1.9 }}>Service Areas</Link>
        </div>
        <div>
          <p className="os-footer-col-head" style={{ fontWeight: 700, marginBottom: 8 }}>Customer Center</p>
          <Link to="/schedule-service" style={{ display: 'block', lineHeight: 1.9 }}>Schedule Service</Link>
          <Link to="/request-a-quote" style={{ display: 'block', lineHeight: 1.9 }}>Request a Quote</Link>
          <Link to="/track" style={{ display: 'block', lineHeight: 1.9 }}>Track My Tech</Link>
          <Link to="/refer" style={{ display: 'block', lineHeight: 1.9 }}>Refer &amp; Earn</Link>
          <Link to="/faqs" style={{ display: 'block', lineHeight: 1.9 }}>FAQs</Link>
        </div>
        <div>
          <p className="os-footer-col-head" style={{ fontWeight: 700, marginBottom: 8 }}>Top Speed</p>
          <Link to="/turbo-search" style={{ display: 'block', lineHeight: 1.9 }}>Turbo Search</Link>
          <Link to="/ask-speedy" style={{ display: 'block', lineHeight: 1.9 }}>Ask Speedy AI</Link>
          <Link to="/tell-speedy" style={{ display: 'block', lineHeight: 1.9 }}>Tell Speedy AI</Link>
          <a href="https://topspeedserviceos.com/top-speed-360" target="_blank" rel="noopener noreferrer" style={{ display: 'block', lineHeight: 1.9 }}>Top Speed 360</a>
          <a href="https://appliance-plus-app.vercel.app" target="_blank" rel="noopener noreferrer" style={{ display: 'block', lineHeight: 1.9 }}>Shop Appliances &amp; Parts — Appliance Plus</a>
          <a href="https://topspeedserviceos.com/appliance-express" target="_blank" rel="noopener noreferrer" style={{ display: 'block', lineHeight: 1.9 }}>Shops — Appliance Express</a>
          <Link to="/about-us" style={{ display: 'block', lineHeight: 1.9 }}>About Us</Link>
          <Link to="/reviews" style={{ display: 'block', lineHeight: 1.9 }}>Reviews</Link>
          <Link to="/our-technicians" style={{ display: 'block', lineHeight: 1.9 }}>Our Technicians</Link>
          <Link to="/contact-us" style={{ display: 'block', lineHeight: 1.9 }}>Contact Us</Link>
          <a href="https://topspeedserviceos.com/jobs" target="_blank" rel="noopener noreferrer" style={{ display: 'block', lineHeight: 1.9 }}>Jobs</a>
          <Link to="/privacy" style={{ display: 'block', lineHeight: 1.9 }}>Privacy Policy</Link>
        </div>
      </div>

      <div className="footer-social" aria-label="Social media">
        <a
          className="footer-social-link"
          href="https://www.facebook.com/profile.php?id=61596590488055"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Top Speed Appliance on Facebook"
          title="Facebook"
        >
          <span className="footer-social-icon" aria-hidden="true">
            <svg className="footer-social-icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.2 8.5V6.9c0-.8.5-1 1-1h1.5V3h-2.3C12 3 10.8 4.6 10.8 6.7v1.8H9v3h1.8V21h3.4v-9.5H16.5l.4-3h-2.7Z" fill="currentColor"/>
            </svg>
          </span>
        </a>

        <a
          className="footer-social-link"
          href="https://www.instagram.com/topspeedappliance/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Top Speed Appliance on Instagram"
          title="Instagram"
        >
          <span className="footer-social-icon" aria-hidden="true">
            <svg className="footer-social-icon-svg" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" fill="currentColor"/>
              <path d="M16.9 3.5H7.1A3.6 3.6 0 0 0 3.5 7.1v9.8A3.6 3.6 0 0 0 7.1 20.5h9.8a3.6 3.6 0 0 0 3.6-3.6V7.1a3.6 3.6 0 0 0-3.6-3.6Zm1.9 13.4a1.9 1.9 0 0 1-1.9 1.9H7.1a1.9 1.9 0 0 1-1.9-1.9V7.1c0-1 .8-1.9 1.9-1.9h9.8c1 0 1.9.8 1.9 1.9v9.8Z" fill="currentColor"/>
              <path d="M17.6 6.9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="currentColor"/>
            </svg>
          </span>
        </a>
      </div>

      <img src="https://cdn.builder.io/api/v1/image/assets%2Fa186f40324f047e6b518d0ea27bf7f66%2Faa11a37d4c46448dbb38b23141033072?format=webp&width=800" alt="Top Speed Appliance Flag" className="footer-flag" loading="lazy" decoding="async" />
    </footer>
  )
}

export default Footer
