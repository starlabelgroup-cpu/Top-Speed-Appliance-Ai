import React from 'react'

/**
 * Super Fly Stream Network — topspeedappliance.net (PT-799, Ramone
 * 2026-12-24). The three-column network board exactly as Ramone's
 * approved design: Super Header (Discover / Super Fly Stream / Connect)
 * over the Left Ad Stream, Center Super Fly Stream and Right Ad Stream.
 * Creatives are the live Campaign 01 ads; the center video is the
 * programmed Super Fly film stream file. No prices beyond the adopted
 * rate card ($99 diagnostic credited toward $210 flat labor).
 */

const BOOK_URL = 'https://topspeedserviceos.com/book'
const VIDEO_URL = 'https://topspeedserviceos.com/api/v1/super-fly-tv/film/morning.mp4'

const wrap = { background: '#04060c', color: '#eef2fa', minHeight: '100vh', padding: '26px 14px 44px', fontFamily: 'inherit' }
const head = { maxWidth: 1180, margin: '0 auto 16px', textAlign: 'center' }
const hTitle = { fontSize: 27, fontWeight: 900, letterSpacing: '.14em', margin: 0 }
const hSub = { color: '#8fa3c8', fontSize: 12.5, letterSpacing: '.3em', marginTop: 6, fontWeight: 700 }
const cols = { display: 'flex', gap: 12, maxWidth: 1180, margin: '0 auto', flexWrap: 'wrap' }
const col = { flex: '1 1 300px', background: '#0a0e1a', border: '1px solid #1c2740', borderRadius: 14, padding: '16px 16px 18px' }
const colCenter = { flex: '1 1 320px', background: '#0a0e1a', border: '1px solid #4a1520', borderRadius: 14, padding: '16px 16px 18px', textAlign: 'center' }
const sideLabel = { fontSize: 16.5, fontWeight: 900, letterSpacing: '.06em', lineHeight: 1.25 }
const discover = { color: '#ff7a6e', fontWeight: 900, letterSpacing: '.14em', fontSize: 13.5, margin: '3px 0 10px' }
const connect = { color: '#35d05a', fontWeight: 900, letterSpacing: '.14em', fontSize: 13.5, margin: '3px 0 10px' }
const item = { display: 'block', color: '#dbe4f5', fontSize: 15.5, padding: '3.5px 0', textDecoration: 'none' }
const livePill = { display: 'inline-block', background: '#0d3316', color: '#35d05a', border: '1px solid #1d5c2e', borderRadius: 999, padding: '3px 16px', fontWeight: 900, fontSize: 13, letterSpacing: '.1em', margin: '8px 0' }
const centerBrand = { fontSize: 25, fontWeight: 900, letterSpacing: '.08em', lineHeight: 1.15 }
const centerStream = { color: '#ff7a6e', fontWeight: 900, letterSpacing: '.18em', fontSize: 15.5, lineHeight: 1.5, marginTop: 4 }
const centerMeta = { color: '#aebbd6', fontSize: 14, lineHeight: 1.55, marginTop: 6 }
const actions = { display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', maxWidth: 1180, margin: '14px auto 20px' }
const btn = { borderRadius: 999, padding: '9px 20px', fontWeight: 900, fontSize: 13, letterSpacing: '.05em', textDecoration: 'none', color: '#fff' }
const streamTitle = { fontSize: 15.5, fontWeight: 900, letterSpacing: '.1em', marginBottom: 10 }
const adCard = { background: '#070a13', border: '1px solid #1c2740', borderRadius: 12, padding: '13px 14px', marginBottom: 12 }
const sponsored = { fontSize: 13, color: '#c8d3ea' }
const sponsoredB = { fontWeight: 900, color: '#fff' }
const adHead = { color: '#f0a6ff', fontSize: 19, fontWeight: 800, lineHeight: 1.3, margin: '6px 0' }
const adBody = { color: '#c8d3ea', fontSize: 14, lineHeight: 1.55 }
const displayLabel = { color: '#5ea8ff', fontSize: 11.5, fontWeight: 800, letterSpacing: '.18em' }
const displayHead = { color: '#fff', fontSize: 18.5, fontWeight: 800, lineHeight: 1.3, margin: '5px 0' }
const featLabel = { color: '#35d05a', fontWeight: 900, letterSpacing: '.14em', fontSize: 14, textAlign: 'center', lineHeight: 1.6 }
const featHead = { color: '#fff', fontSize: 23, fontWeight: 900, textAlign: 'center', lineHeight: 1.3, margin: '8px 0 4px' }
const featMeta = { color: '#aebbd6', fontSize: 13.5, textAlign: 'center' }
const bookBtn = { display: 'block', background: 'linear-gradient(180deg,#f04438,#b91c1c)', color: '#fff', textAlign: 'center', borderRadius: 10, padding: '14px', fontWeight: 900, fontSize: 17, letterSpacing: '.05em', textDecoration: 'none', marginTop: 14 }
const note = { maxWidth: 1180, margin: '16px auto 0', color: '#7286ab', fontSize: 12.5, textAlign: 'center', lineHeight: 1.6 }

export default function SuperFlyNetworkPage() {
  return (
    <div style={wrap}>
      <div style={cols}>
        <div style={col}>
          <div style={discover}>DISCOVER</div>
          <span style={item}>Search Ads</span>
          <span style={item}>Ad Network</span>
          <span style={item}>Ad Marketplace</span>
          <span style={item}>Promotions</span>
          <span style={item}>Local Offers</span>
        </div>

        <div style={colCenter}>
          <div style={centerStream}>SUPER FLY STREAM</div>
          <div><span style={livePill}>LIVE</span></div>
          <div style={centerMeta}>Sponsored content<br />Video &middot; Display &middot; Native</div>
        </div>

        <div style={col}>
          <div style={connect}>CONNECT</div>
          <a style={item} href={BOOK_URL}>Book Service</a>
          <a style={item} href="https://topspeedserviceos.com/">Ask Speedy</a>
          <a style={item} href="/account">My Account</a>
          <a style={item} href="/track">Track Tech</a>
          <a style={item} href="https://topspeedserviceos.com/">Live Video</a>
        </div>
      </div>

      <div style={actions}>
        <a style={{ ...btn, background: '#c8111a' }} href="https://topspeedserviceos.com/overdrive">ENGAGE OVERDRIVE</a>
        <a style={{ ...btn, background: '#12805c' }} href={BOOK_URL}>BOOK SERVICE</a>
        <a style={{ ...btn, background: '#1d4ed8' }} href="https://topspeedserviceos.com/">ASK SPEEDY</a>
        <a style={{ ...btn, background: '#131a2c', border: '1px solid #2a3a5f' }} href="tel:+18444607038">CALL (844) 460-7038</a>
      </div>

      <div style={cols}>
        <div style={col}>
          <div style={adCard}>
            <div style={sponsored}><span style={sponsoredB}>Sponsored</span> &middot; Google Search Ads</div>
            <div style={{ color: '#dbe4f5', fontSize: 14.5, marginTop: 5 }}>Top Speed Appliance &rsaquo; topspeedserviceos.com</div>
            <div style={adHead}>Refrigerator Repair in Broward County — $99 Diagnostic</div>
            <div style={adBody}>$99 diagnostic credited toward $210 flat labor. Mon–Fri 8–7. Book appliance repair with Top Speed Appliance.</div>
          </div>
          <div style={adCard}>
            <div style={displayLabel}>DISPLAY ADVERTISING</div>
            <div style={displayHead}>Freezer Repair in Lauderdale Lakes</div>
            <div style={adBody}>Sponsored &middot; Lauderdale Lakes. Book appliance repair with Top Speed Appliance.</div>
          </div>
        </div>

        <div style={colCenter}>
          <div style={{ ...streamTitle, textAlign: 'center' }}>CENTER SUPER FLY STREAM</div>
          <div style={adCard}>
            <div style={featLabel}>&#9679; LIVE —<br />FEATURED VIDEO ADVERTISEMENT</div>
            <video src={VIDEO_URL} autoPlay muted loop playsInline controls style={{ width: '100%', borderRadius: 10, display: 'block', margin: '10px 0', background: '#000' }} />
            <div style={featHead}>Refrigerator Repair in Broward County</div>
            <div style={featMeta}>Video &middot; Sponsored &middot; Interactive &middot; Live</div>
            <a style={bookBtn} href={BOOK_URL}>BOOK SERVICE</a>
          </div>
        </div>

        <div style={col}>
          <div style={adCard}>
            <div style={displayLabel}>DISPLAY ADVERTISING</div>
            <div style={displayHead}>Ice Maker Repair</div>
            <div style={adBody}>Sponsored &middot; Lauderdale Lakes. Book appliance repair with Top Speed Appliance.</div>
          </div>
          <div style={adCard}>
            <div style={sponsored}><span style={sponsoredB}>Sponsored</span> &middot; Google Search Ads</div>
            <div style={{ color: '#dbe4f5', fontSize: 14.5, marginTop: 5 }}>Top Speed Appliance &rsaquo; topspeedserviceos.com</div>
            <div style={adHead}>Washer Repair in Fort Lauderdale — $99 Diagnostic</div>
            <div style={adBody}>$99 diagnostic credited toward $210 flat labor. Mon–Fri 8–7. Book appliance repair with Top Speed Appliance.</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: '26px auto 0' }}>
        <div style={{ ...streamTitle, textAlign: 'center', fontSize: 17 }}>PARTNER AD SYSTEMS — ALL IN THE NETWORK</div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {[
            ['SUPER FLY STREAM', 'AdStream sponsored content and the Google Search Ads system for Top Speed.', 'LIVE'],
            ['PULSESTREAM X', 'Partner website video and display placements — Campaign 01 placements active.', 'ACTIVE'],
            ['PULSEDISPLAY', 'The display network: banners, native and in-content advertising.', 'ACTIVE'],
            ['LOW FLY STREAM', 'Ad stream for low-visibility partner websites and local news outlets.', 'LIVE'],
            ['AD UPDATES', 'Listing ad updates pushed on Zillow and Realtor.', 'LIVE'],
            ['AD VISUALS', 'Streaming visual ads across the Top Speed surfaces.', 'LIVE'],
            ['FLYWHEEL', 'The AI advertising platform — Ad Central, AdShare and AdField — bridged into the stream.', 'LIVE'],
            ['AD GPS', 'Ad event tracking across the network.', 'LIVE'],
            ['AD RUN', 'The weekly ad run sheet across ads, posts, search and offers.', 'LIVE'],
          ].map(([name, desc, status]) => (
            <div key={name} style={{ flex: '1 1 260px', background: '#0a0e1a', border: '1px solid #1c2740', borderRadius: 12, padding: '13px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 900, fontSize: 14.5, letterSpacing: '.06em' }}>{name}</span>
                <span style={{ background: '#0d3316', color: '#35d05a', border: '1px solid #1d5c2e', borderRadius: 999, padding: '2px 10px', fontWeight: 900, fontSize: 11 }}>{status}</span>
              </div>
              <div style={{ color: '#aebbd6', fontSize: 13.5, lineHeight: 1.55, marginTop: 6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={note}>SUPER FLY STREAM NETWORK — live ad inventory on both sides of the stream. The left side runs search &amp; display, the center carries the featured Super Fly Stream, and the right side runs offers &amp; shopping.</div>
    </div>
  )
}
