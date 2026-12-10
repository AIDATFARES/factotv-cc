/**
 * Facto TV — central business configuration.
 *
 * Every claim the website makes about the business is read from this file
 * (or ./pricing.js). `null` means "not confirmed yet": the UI hides the value
 * instead of guessing. Only enter facts that are true for Facto TV.
 */

export const site = {
  name: 'Facto TV',
  shortName: 'Facto TV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['FactoTV', 'Facto IPTV', 'FactoTV IPTV', 'Facto TV IPTV', 'factotv.cc'],
  /** Date of the last meaningful content update — used as the sitemap lastmod. */
  contentUpdated: '2026-12-07',
  /**
   * Search-engine ownership codes. Paste ONLY the content="…" value:
   *  - google: Search Console → HTML tag
   *  - bing:   Bing Webmaster Tools → msvalidate.01
   *  - yandex: Yandex Webmaster → meta tag
   */
  verification: { google: null, bing: null, yandex: null },
  legalName: null, // registered company name, once confirmed
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.factotv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'IPTV subscription with live sport, movies and series in up to 4K, from the USA to Europe.',
  description:
    'Facto TV is an IPTV subscription for viewers in the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, EPG, 1 to 3 screens and WhatsApp help around the clock.',
  ogImage: '/og/factotv-share.png',
  themeColor: '#fbf8f1',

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
  general: 'Hi Facto TV, could you tell me more about your IPTV plans?',
  header: 'Hi Facto TV, I have a quick question before I order.',
  support: 'Hi Facto TV, I need a hand with my setup.',
  help: (topic) => `Hi Facto TV, I read "${topic}" in the help centre but I still need some help.`,
  installation: (device) => `Hi Facto TV, can you guide me through setting up the service on my ${device}?`,
  plan: (planLabel, devices) =>
    `Hi Facto TV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi Facto TV, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hi Facto TV, can you confirm whether the channels I follow are in your line-up?',
  category: (name) => `Hi Facto TV, I would like to know more about your ${name} section.`,
  freeTrial: 'Hi Facto TV, I would like to start a free trial.',
  reseller: (credits, price) =>
    credits
      ? `Hi Facto TV, I am interested in the ${credits}-credit reseller pack (${price}).`
      : 'Hi Facto TV, I would like to know how to become a reseller.',
  resellerDemo: 'Hi Facto TV, could I see the reseller panel before I buy credits?',
  footer: 'Hi Facto TV, I have a question for the team.',
};
