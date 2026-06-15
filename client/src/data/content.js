/*
 * Homepage content — copy transcribed from the public reference site.
 * Centralized so it can be edited in one place (or later sourced from the API).
 */

import { images } from './assets'
import { externalLinks, contact } from './siteConfig'

export const hero = {
  tagline: 'skin · mind · body',
  heading: 'We are three-dimensional.',
  body: 'skin, mind, and body — because wellness is multi-dimensional.',
  cta: 'Empowering you to be selfkind…',
}

/* The three pillars (skin / mind / body) */
export const pillars = [
  {
    id: 'skin',
    title: 'skin',
    body: 'We offer aesthetic treatments to rejuvenate the skin, including skin boosters and toxins, tailored to your needs at our skincare clinic. Our goal is to help you look and feel your best.',
    image: images.skin,
    cta: { label: 'Book now', href: externalLinks.booking, type: 'external' },
  },
  {
    id: 'mind',
    title: 'mind',
    body: 'We teach yoga, a physical yet powerful approach to support mental health and wellbeing, helping to unite the mind and body.',
    image: images.mind,
    cta: { label: 'Find out more', href: `mailto:${contact.email}`, type: 'mail' },
  },
  {
    id: 'body',
    title: 'body',
    body: 'Food is medicine for the body, and we strive to educate you about nutrition and motivate you to make positive health changes.',
    image: images.body,
    cta: { label: 'Read our journal posts', href: '/#journal', type: 'anchor' },
  },
]

export const journalIntro = {
  heading: 'Journal',
  body: 'A series of posts that will explore different topics on: nourishing the body, calming your mind, and/or caring for your skin.',
}

export const subscribe = {
  heading: 'Subscribe',
  body: 'Be the first to know when a new journal is published — sign up to email notifications!',
  placeholder: 'Your email address',
  cta: 'Sign up',
}

export const contactSection = {
  heading: 'Contact us',
  body: 'Have a question about treatments, classes or nutrition? Send us a message and we will be in touch.',
}

/* Announcement bar text (matches the reference banner) */
export const announcement = {
  text: 'Our Journal posts are live!',
  cta: 'Click here to subscribe',
  href: '/#subscribe',
}
