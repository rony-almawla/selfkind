/*
 * Server-side chatbot knowledge base (Mode A: rule-based / FAQ).
 * Mirror of client/src/data/faq.js so the API can answer authoritatively.
 */

export const chatbotConfig = {
  fallback:
    "I'm not sure about that one yet. You can email us at info@selfkind.app and the team will be happy to help.",
}

export const faqs = [
  {
    intent: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon'],
    answer: 'Hello! 🌿 How can I help you on your wellness journey today?',
  },
  {
    intent: 'skin-treatments',
    keywords: ['treatment', 'skin', 'aesthetic', 'booster', 'toxin', 'botox', 'facial', 'clinic'],
    answer:
      'At our skincare clinic we offer aesthetic treatments to rejuvenate the skin, including skin boosters and toxins, tailored to your needs.',
    actions: [
      { label: 'Book now', href: 'https://facesconsent.com/bookings/wihad-elkordie', type: 'external' },
    ],
  },
  {
    intent: 'booking',
    keywords: ['book', 'booking', 'appointment', 'schedule', 'reserve'],
    answer: 'You can book aesthetic treatments through our online booking system. Tap below to get started.',
    actions: [
      { label: 'Book now', href: 'https://facesconsent.com/bookings/wihad-elkordie', type: 'external' },
    ],
  },
  {
    intent: 'yoga',
    keywords: ['yoga', 'mind', 'mental', 'class', 'classes', '1:1', 'group', 'meditat'],
    answer:
      'We teach yoga as a powerful way to support mental health and wellbeing, helping unite the mind and body. We offer both group and 1:1 sessions.',
    actions: [{ label: 'Email us', href: 'mailto:info@selfkind.app', type: 'mail' }],
  },
  {
    intent: 'nutrition',
    keywords: ['nutrition', 'food', 'diet', 'body', 'eat', 'gut', 'microbiome'],
    answer:
      'Food is medicine for the body. We help educate you about nutrition and motivate positive health changes — and we share more in our journal.',
    actions: [{ label: 'Read the journal', href: '/#journal', type: 'anchor' }],
  },
  {
    intent: 'location',
    keywords: ['where', 'location', 'address', 'directions', 'marlow', 'find you'],
    answer: 'You can find us at 9A Spittal Street, Marlow, UK.',
    actions: [
      {
        label: 'Get directions',
        href: 'https://www.google.com/maps/dir/?api=1&destination=9A+Spittal+Street+Marlow+UK',
        type: 'external',
      },
    ],
  },
  {
    intent: 'contact',
    keywords: ['contact', 'email', 'phone', 'reach', 'message', 'get in touch'],
    answer: 'The easiest way to reach us is by email at info@selfkind.app, or use the contact form on this page.',
    actions: [{ label: 'Email us', href: 'mailto:info@selfkind.app', type: 'mail' }],
  },
  {
    intent: 'journal',
    keywords: ['journal', 'blog', 'post', 'article', 'read', 'subscribe', 'newsletter'],
    answer:
      'Our journal explores nourishing the body, calming the mind and caring for the skin. You can subscribe to get notified when a new post goes live.',
    actions: [{ label: 'Subscribe', href: '/#subscribe', type: 'anchor' }],
  },
  {
    intent: 'hours',
    keywords: ['hours', 'open', 'opening', 'time', 'when are you'],
    answer:
      'For current opening hours and availability, please email info@selfkind.app — we will be glad to help find a time that suits you.',
  },
  {
    intent: 'thanks',
    keywords: ['thank', 'thanks', 'cheers', 'appreciate'],
    answer: "You're very welcome 🌿 Take care and be selfkind.",
  },
]
