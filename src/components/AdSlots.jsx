import React from 'react'

/**
 * Real ad placements (Ramone directive 2026-12-18: "Add ads updates
 * ads" + "Everything" — Ad Updates ads across
 * the whole .net site, matching the flagship's page-type coverage,
 * each placement ONCE per page).
 *
 * Both systems are the live production embeds, not placeholders:
 *  - Ad Updates: the [data-tops-updates] slots are filled by
 *    /tops-updates-embed.js (loaded in index.html from the flagship
 *    origin) from the Service OS Ad Updates feed (42 active promos).
 * Both embeds watch the DOM with MutationObserver, so slots rendered
 * by React are picked up. An empty feed leaves the slot dark — no
 * house/sample creative is ever injected by this component.
 */
export function TopsUpdatesSlot({ placement, layout, style }) {
  return (
    <div
      data-tops-updates
      data-placement={placement}
      data-layout={layout}
      style={style}
    />
  )
}

/** Standard in-flow wrap for a mid-page ad placement — neutral
 *  container that sits correctly inside both design systems on this
 *  site (the net-os pages and the service/city template pages). */
export function AdSection({ children }) {
  return (
    <div className="ts-ad-slot" style={{ maxWidth: 1120, margin: '26px auto', padding: '0 20px' }} aria-label="Sponsored">
      {children}
    </div>
  )
}
