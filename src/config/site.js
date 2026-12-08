/**
 * Ravunoza4K — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Ravunoza4K.
 */

export const site = {
  name: 'Ravunoza4K',
  shortName: 'Ravunoza4K',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Ravunoza 4K', 'Ravunoza', 'Ravunoza IPTV', 'Ravunoza TV', 'Ravunoza4K IPTV', 'Ravunoza 4K IPTV', 'ravunoza4k.shop'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-08',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.ravunoza4k.shop',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'A 4K IPTV provider for live sport, films and series, with a free trial.',
  description:
    'Ravunoza4K is an IPTV provider for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD films and series, EPG, 1 to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/ravunoza4k-share.png',
  themeColor: '#101c1e',

  contact: {
    whatsappE164: '+213552069874',
    whatsappDigits: '213552069874',
    email: null, // add a real support mailbox when one exists
  },

  social: [], // real profiles only, e.g. { name: 'Instagram', url: 'https://…' }
};

/**
 * Confirmed business facts. `null` = unconfirmed → hidden on the site.
 * Never fill these with estimates.
 */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // requested over WhatsApp
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi Ravunoza4K, could you send me the details of your IPTV plans?',
  header: 'Hi Ravunoza4K, I have one question before I order.',
  support: 'Hi Ravunoza4K, I need a hand with my setup.',
  help: (topic) => `Hi Ravunoza4K, I read \"${topic}\" in the help centre but the problem is still there.`,
  installation: (device) => `Hi Ravunoza4K, can you guide me through the setup on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Ravunoza4K, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Ravunoza4K, I would like the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} for ${price}. What happens next?`,
  channels: 'Hi Ravunoza4K, can you tell me if the channels I follow are part of your line-up?',
  category: (name) => `Hi Ravunoza4K, can you tell me more about the ${name} section?`,
  freeTrial: 'Hi Ravunoza4K, I would like to start a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi Ravunoza4K, I am looking at the ${credits}-credit reseller pack (${price}).`
      : 'Hi Ravunoza4K, I would like to know how your reseller program works.',
  resellerDemo: 'Hi Ravunoza4K, could you show me the reseller panel before I buy credits?',
  footer: 'Hi Ravunoza4K, I have a question for the team.',
};
