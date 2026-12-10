import { site, facts } from '@/config/site';

/**
 * Legal pages: draft texts that match how this site actually works (no
 * accounts, no tracking cookies, no payments on the site; forms only
 * prepare a WhatsApp message). Square-bracket placeholders are details the
 * operator must still fill in. Have a lawyer review them; while
 * `legalReviewed` is false each page shows a draft notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Facto TV”, “we”, “us”)` : 'Facto TV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Facto TV Terms of Service: Orders, Screens & Household Use',
    metaDescription: 'Facto TV terms of service for the best IPTV subscription: how an order is confirmed, how many screens each plan allows, household use, refunds, support.',
    description: 'The rules that apply when you use this website or take a Facto TV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover everyone who visits ${domain} and every subscription supplied by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What we provide', p: ['Facto TV gives you access to an internet television service. When your order is confirmed we send a login for you to enter in a compatible player app made by a third party. We neither make, sell nor control those apps.', 'The channel and VOD line-up changes over time. If a particular channel matters to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which merely prepare that message. This website takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Every plan lets a set number of screens play at once. You may install the player on more devices, but only that many can stream together.', 'Your login is for your own household. Passing it to people outside your home, reselling it or posting it online is not allowed, and such lines may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree not to use the service for unlawful purposes, not to disrupt it, not to record or redistribute streams and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running well, but the result also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise an uninterrupted service.'] },
      { h: '8. Copyright', p: ['We respect content owners’ rights. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law permits, Facto TV is not liable for indirect or consequential loss arising from the use of the service. Nothing in these terms removes your legal rights as a consumer.'] },
      { h: '10. Updates to these terms', p: ['We may revise these terms now and then. The date at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Facto TV Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'Facto TV privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your rights over it.',
    description: 'What this website and the Facto TV team collect, why we collect it and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. Data on the website', p: ['The website has no customer accounts and does not save what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run in your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may handle routine technical data such as IP address, browser type and pages requested, in order to serve the site securely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores a single session flag in your browser so the WhatsApp tip stays closed once dismissed. If that changes we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp chats', p: ['When you message us on WhatsApp we can see your number, profile name and messages. We use them to reply, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is necessary: your contact number, your plan with its start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records stay as long as they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. We share it only with providers needed to operate the service, or where the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may grant you further rights.`] },
      { h: '9. Changes', p: ['This policy may be updated. The “last updated” date above marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Facto TV Refund Policy: 5-Day Window for Technical Faults',
    metaDescription: 'Facto TV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you can ask for a refund. Conditions explained.',
    description: 'When a Facto TV subscription can be refunded and how to request it.',
    sections: [
      { h: '1. Look before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or specific channels before you pay. A [free trial](/free-trial/) on request removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you can ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To request a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Where refunds do not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not cover an internet line below the recommended speed, a device that cannot run a suitable player or a change of mind after the service worked as described.'] },
      { h: '4. Give us the chance to fix it', p: ['Most issues, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved fast. Please let the team help before a refund is processed.'] },
      { h: '5. Paying refunds out', p: ['Approved refunds go back through the original payment method where possible, and the timing depends on that method.'] },
      { h: '6. Your statutory rights', p: ['Nothing in this policy limits the rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Facto TV DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'Facto TV DMCA and copyright policy: how rights holders send a notice, what it has to include, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Facto TV, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['Facto TV respects the rights of content owners and expects its customers to do likewise. We look at every copyright notice and act on valid ones, which may mean removing or disabling access to the material in question.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The physical or electronic signature of the rights holder or of someone authorised to act for them', 'A description of the copyrighted work you believe was infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you are allowed to act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, you may send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Using them does not imply endorsement.'] },
    ],
  },
};
