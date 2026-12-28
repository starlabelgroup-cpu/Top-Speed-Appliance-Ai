// Poster cover overlays (2026-12-18, PT-667).
//
// The 2026 poster assets carry the WRONG phone (954-931-7997 — the
// Turbo/Cleanout Vents number) baked into their artwork as the Top Speed
// call number. The public Top Speed number is (844) 460-7038. The asset
// files themselves cannot be re-rendered through the text-only GitHub
// write path, so every surface that renders a carrier poster wraps it in
// .ts-band-poster and covers the baked number with a live overlay
// restating the public number. Cover geometry was measured per creative
// from the asset files (see src/styles/net-os.css: .ts-call-band height
// modifiers, .ts-diag-cover, .ts-oven-cover).
//
// posterCoverFor(src) returns the cover span's className, or null when
// the asset carries no baked number (photos, the logo lockup, the hero
// poster — all verified clean by direct inspection of the asset files).

const BAND_130 = [ // 960x1200 .webp — baked band = bottom 13.0%
  'visual-fridge-not-cooling.webp',
  'visual-same-day.webp',
  'visual-washer-dryer.webp',
  'visual-ask-speedy.webp',
]
const BAND_106 = [ // 1200x1500 .jpg — baked band = bottom 10.6%
  'visual-book-now.jpg',
  'visual-washer-dryer.jpg',
  'visual-high-performance.jpg',
  'visual-fast-reliable.jpg',
  'visual-fridge-not-cooling.jpg',
  'visual-fix-fast.jpg',
  'visual-same-day.jpg',
  'visual-refrigerator.jpg',
  'visual-dishwasher.jpg',
  'visual-dryer.jpg',
  'visual-oven-range.jpg',
  'visual-freezer-ice.jpg',
  'visual-commercial.jpg',
]
const BAND_1125 = [ // 1200x1200 .jpg — baked band = bottom 11.25%
  'visual-microwave-disposal.jpg',
  'visual-installation.jpg',
  'visual-track.jpg',
  'visual-speedy.jpg',
]
const BAND_130W = [ // 1200x675 service-page banners — baked band = bottom 13.04%
  'page-washer.webp',
  'page-dryer.webp',
  'page-oven.webp',
  'page-refrigerator.webp',
  'page-dishwasher.webp',
]

export const POSTER_COVER_TEXT = 'CALL NOW · 844-460-7038'

export function posterCoverFor(src) {
  if (!src) return null
  const file = String(src).split('/').pop()
  if (file === 'visual-cities.webp' || file === 'visual-cities.jpg') return 'ts-call-band'
  if (BAND_130.includes(file)) return 'ts-call-band band-p130'
  if (BAND_106.includes(file)) return 'ts-call-band band-p106'
  if (BAND_1125.includes(file)) return 'ts-call-band band-p1125'
  if (BAND_130W.includes(file)) return 'ts-call-band band-p130w'
  if (file === 'visual-diagnostic.webp') return 'ts-diag-cover diag-webp'
  if (file === 'visual-diagnostic.jpg') return 'ts-diag-cover diag-jpg'
  if (file === 'visual-oven.jpg') return 'ts-oven-cover'
  return null
}
