import React from 'react'
import { Link } from 'react-router-dom'
import { SERVICE_OS_LINKS } from '../lib/serviceOs'

/**
 * Account landing pages (Ramone directive 2026-11-30): one dedicated
 * landing page per account track, linked from the Overdrive TV
 * homepage's audience cards on the flagship:
 *   /homeownersaccounts            -> Appliance Connect (homeowners)
 *   /propertymanagersaccounts      -> Appliance Connect Pro (PMs)
 *   /topspeedcommercialaccounts    -> Top Speed commercial accounts
 *   /applianceprocommercialaccounts -> Appliance Pro commercial
 * Accounts themselves live on the Service OS — every CTA lands on the
 * real signup or the real app for that track. Accounts are free and
 * complete on the spot; customers pay only for booked work.
 */
const TRACKS = {
  homeowners: {
    eyebrow: 'Appliance Connect · For Homeowners',
    title: 'Homeowner accounts',
    lede: 'One free account for your home and every appliance in it. Book, track and manage all your service through Appliance Connect — you sign up on the spot and pay only for work you book.',
    points: [
      { h: 'Book any of the 9 services', p: 'Refrigerator, washer, dryer, oven/range, dishwasher, freezer & ice maker, microwave, garbage disposal and installation — one account books them all.' },
      { h: 'Track My Tech, live', p: 'See your technician on the way and follow each job from dispatch to done — no phone tag, no guessing.' },
      { h: 'History & receipts in one place', p: 'Every visit, quote, invoice and receipt stays on your account, along with your appliances — the next booking starts already knowing your home.' },
      { h: 'Referral rewards', p: 'Your account carries your personal referral link: $25 credit per completed referral, rising to $35 at 5–9 and $50 at 10+, plus $100 at 10 and $250 at 25 lifetime referrals. Your friend gets $25 off their first repair.' },
    ],
    note: 'Honest pricing: the $99 residential diagnostic is collected at booking and credited in full toward your approved repair. Repair labor is a flat $210 and every repair is backed by a 90-day parts & labor warranty. Mon–Fri, 8am–7pm · 65 cities across Broward, Palm Beach & Miami-Dade.',
    ctas: [
      { label: 'Create your free account', href: SERVICE_OS_LINKS.signup, style: 'red' },
      { label: 'Sign in to Appliance Connect', href: SERVICE_OS_LINKS.app, style: 'ghost' },
      { label: 'Book a repair', to: '/book', style: 'ghost' },
    ],
  },
  'property-managers': {
    eyebrow: 'Appliance Connect Pro · For Property Managers',
    title: 'Property manager accounts',
    lede: 'One free business account for every unit you manage. Book per unit, follow every job, and keep invoices property-by-property through Appliance Connect Pro — the property-manager side of the same Service OS.',
    points: [
      { h: 'Every property, one account', p: 'Homes, rentals and multi-unit portfolios under a single business login — no separate account per address.' },
      { h: 'Property-manager pricing', p: '$45 per-unit service call and $185 flat labor per unit, with parts at written quote. No work is ever done without an approved quote.' },
      { h: 'Dispatched like clockwork', p: 'Requests land with Service Setters, the dispatch heart of Top Speed, and the right tech rolls — tracked live at every stage.' },
      { h: 'Refer on the partner track', p: 'Property managers refer on the same referral program and the same approved terms — your partner code and stats live in Appliance Connect Pro.' },
    ],
    note: 'Accounts are free and complete on the spot — you pay only for booked work at the property-manager rate. Mon–Fri, 8am–7pm · 65 cities across Broward, Palm Beach & Miami-Dade · 90-day parts & labor warranty on repairs.',
    ctas: [
      { label: 'Create your free account', href: SERVICE_OS_LINKS.signup, style: 'red' },
      { label: 'Sign in to Appliance Connect Pro', href: SERVICE_OS_LINKS.connectProApp, style: 'ghost' },
      { label: 'Property manager details', href: SERVICE_OS_LINKS.propertyManagers, style: 'ghost' },
    ],
  },
  'topspeed-commercial': {
    eyebrow: 'Top Speed Commercial',
    title: 'Top Speed commercial accounts',
    lede: 'A commercial account with Top Speed Appliance for restaurants, laundromats, property groups and facilities — commercial appliance repair run on the same Service OS, with written quotes before any work begins.',
    points: [
      { h: 'Commercial kitchens, laundry & refrigeration', p: 'Commercial cooking equipment, commercial laundry, refrigeration and dishwashers — serviced by Company Techs and vetted network providers.' },
      { h: 'Priced by written quote', p: 'Commercial work is priced by custom written quote for your site and equipment — approved by you in writing before a wrench turns.' },
      { h: 'One connected record', p: 'Every site visit, quote, invoice and receipt lives on your account, across every location you run.' },
      { h: 'Same dispatch discipline', p: 'Service Setters dispatch, live job tracking and a 90-day parts & labor warranty on repairs — the same system that runs our residential network.' },
    ],
    note: 'Open Monday–Friday, 8am–7pm across 65 cities in Broward, Palm Beach & Miami-Dade. Commercial accounts are free to open — you pay only for approved, quoted work.',
    ctas: [
      { label: 'Open Appliance Pro', href: SERVICE_OS_LINKS.appliancePro, style: 'red' },
      { label: 'Sign in to Appliance Pro', href: SERVICE_OS_LINKS.appliancePro, style: 'ghost' },
      { label: 'Create your free account', href: SERVICE_OS_LINKS.signup, style: 'ghost' },
      { label: 'Book service', to: '/book', style: 'ghost' },
    ],
  },
  'appliance-pro-commercial': {
    eyebrow: 'Appliance Pro · Commercial',
    title: 'Appliance Pro commercial accounts',
    lede: 'Appliance Pro is the commercial portal of Top Speed Appliance — businesses only. Your commercial account, jobs, quotes and invoices live here, separate from the homeowner side.',
    points: [
      { h: 'Commercial only, by design', p: 'Appliance Pro serves businesses and commercial accounts exclusively — homeowners and property managers have their own doors, so nothing gets mixed.' },
      { h: 'Jobs, quotes & invoices in one place', p: 'Request service, approve written quotes and pull invoices from one dashboard, for every site you operate.' },
      { h: 'Refer on the partner track', p: 'Businesses refer through Appliance Pro on the same referral program and the same approved terms — your partner code and stats live where you already work.' },
      { h: 'Run on the Service OS', p: 'Appliance Pro is one face of the single Top Speed Service OS — dispatch, tracking, payments, reviews and referrals all connected.' },
    ],
    note: 'Accounts are free and complete on the spot. Commercial work is priced by written quote. Mon–Fri, 8am–7pm · 65 cities across Broward, Palm Beach & Miami-Dade.',
    ctas: [
      { label: 'Open Appliance Pro', href: SERVICE_OS_LINKS.appliancePro, style: 'red' },
      { label: 'Sign in to Appliance Pro', href: SERVICE_OS_LINKS.appliancePro, style: 'ghost' },
      { label: 'Create your free account', href: SERVICE_OS_LINKS.signup, style: 'ghost' },
      { label: 'Book service', to: '/book', style: 'ghost' },
    ],
  },
}

export default function AccountLandingPage({ track }) {
  const t = TRACKS[track] || TRACKS.homeowners
  return (
    <div className="os-page">
      <div className="os-wrap">
        <p className="al-eyebrow">{t.eyebrow}</p>
        <h1 className="os-h1">{t.title}</h1>
        <p className="os-sub">{t.lede}</p>

        <div className="al-ctas">
          {t.ctas.map((c) =>
            c.to ? (
              <Link key={c.label} className={`os-btn os-btn-${c.style}`} to={c.to}>
                {c.label}
              </Link>
            ) : (
              <a
                key={c.label}
                className={`os-btn os-btn-${c.style}`}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.label}
              </a>
            ),
          )}
        </div>

        <div className="al-grid">
          {t.points.map((pt) => (
            <div key={pt.h} className="al-card">
              <h3>{pt.h}</h3>
              <p>{pt.p}</p>
            </div>
          ))}
        </div>

        <p className="al-note">{t.note}</p>

        <div className="al-ctas">
          <a className="os-btn os-btn-red" href={SERVICE_OS_LINKS.signup} target="_blank" rel="noopener noreferrer">
            Create your free account
          </a>
          <Link className="os-btn os-btn-ghost" to="/service-directory">
            Browse the service directory
          </Link>
        </div>
      </div>
    </div>
  )
}
