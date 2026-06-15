/*
 * Centralized site configuration.
 * All navigation, contact details, external URLs and brand strings live here so
 * content is never hardcoded across components. Replace placeholder values with
 * your own authorized details.
 */

export const brand = {
  name: 'selfkind',
  tagline: 'skin · mind · body',
  title: 'selfkind: Your Wellness Space',
  description:
    'We are three-dimensional — skin, mind, and body — because wellness is multi-dimensional. selfkind is a wellness space offering aesthetics, yoga and nutrition.',
  themeColor: '#4a5a6a',
  url: 'https://selfkind.app',
}

/* Header navigation (anchor links scroll to homepage sections) */
export const navLinks = [
  { label: 'skin', href: '/#skin' },
  { label: 'mind', href: '/#mind' },
  { label: 'body', href: '/#body' },
  { label: 'journal', href: '/#journal' },
  { label: 'contact', href: '/#contact' },
]

export const contact = {
  email: 'info@selfkind.app',
  address: {
    line: '9A Spittal Street',
    city: 'Marlow',
    country: 'UK',
    full: '9A Spittal Street, Marlow, UK',
  },
  // Google Maps directions link to the studio address
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=9A+Spittal+Street+Marlow+UK',
}

/* External services referenced on the reference site */
export const externalLinks = {
  // Aesthetics booking system (third-party, opens in new tab)
  booking: 'https://facesconsent.com/bookings/wihad-elkordie',
  googlePrivacy: 'https://policies.google.com/privacy',
  googleTerms: 'https://policies.google.com/terms',
}

export const footerLinks = [{ label: 'Privacy Policy', href: '/privacy-policy' }]

export const social = [
  // Replace hrefs with the brand's real profiles when available.
  { label: 'Instagram', href: '#', icon: 'Instagram' },
  { label: 'Email', href: 'mailto:info@selfkind.app', icon: 'Mail' },
]

export const legal = {
  copyright: `Copyright © ${new Date().getFullYear()} selfkind - All Rights Reserved.`,
}
