import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that match how this website really works (no customer
 * accounts, no tracking cookies, no payments on the site; forms only prepare
 * a WhatsApp message). Bracketed placeholders mark details the operator still
 * has to supply. Have them checked, ideally by a lawyer; while
 * `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-08';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“Ravunoza4K”, “we”, “us”)` : 'Ravunoza4K (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'Ravunoza4K Terms of Service: Orders, Screens, Household Use',
    metaDescription: 'Ravunoza4K terms of service for the best IPTV subscription: how an order is confirmed, how many screens a plan allows, household use, refunds and support.',
    description: 'The rules that apply when you use this website or take a Ravunoza4K plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to every visitor of ${domain} and to each subscription provided by ${operator}. By ordering, you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['Ravunoza4K provides access to an internet television service. Once your order is confirmed we send a login that you enter into a compatible player app made by a third party. We neither build nor control those apps.', 'The channel and VOD line-up changes over time. If one channel decides your purchase, ask [the team](/contact/) first, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare the message. The website takes no payment.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment options in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a set number of screens play at the same time. You can put the player on more devices, but only that number can stream together.', 'Your login is meant for your own household. Passing it to people outside your home, reselling it or posting it online is forbidden, and such lines can be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Fair use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams, and not to get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running, but what you see also depends on your internet line, your device and third-party apps, which we do not control. We cannot promise an interruption-free service.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, Ravunoza4K is not liable for indirect or consequential loss arising from use of the service. Nothing here removes your legal rights as a consumer.'] },
      { h: '10. Changes', p: ['We may revise these terms. The date at the top of the page marks the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Send questions about these terms to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'Ravunoza4K Privacy Policy: No Accounts, No Tracking Cookies',
    metaDescription: 'Ravunoza4K privacy policy: no user accounts or tracking cookies, forms that only open WhatsApp, the little subscription data we keep and your data rights.',
    description: 'What this website and the Ravunoza4K team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy describes how ${operator} treats personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website gathers', p: ['The website has no customer accounts and does not keep what you type into forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms run inside your browser and open WhatsApp with a ready message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data, such as IP address, browser type and requested pages, to deliver the site safely.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where the law requires it.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, and its own privacy policy covers how it handles messages.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To view, correct or erase your data, contact us on [WhatsApp](/contact/)${emailLine}. Local law where you live may give you further rights.`] },
      { h: '9. Updates', p: ['This policy can change. The “last updated” date above shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'Ravunoza4K Refund Policy: 5 Days for Technical Faults',
    metaDescription: 'Ravunoza4K refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Conditions and steps explained.',
    description: 'When a Ravunoza4K subscription can be refunded and how to ask.',
    sections: [
      { h: '1. Look before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels before paying. A [free trial](/free-trial/) on request removes most of the guesswork.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If we cannot fix it in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask for a refund, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. Where a refund does not apply', p: ['Refunds cover faults on our side that support cannot solve. They normally do not cover an internet line below the recommended speed, a device that cannot run a suitable player, or a change of mind once the service worked as described.'] },
      { h: '4. Give us the first try', p: ['Most faults, such as [login errors](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/4k-iptv-picture/), are quick to solve. Please let the team help before a refund is processed.'] },
      { h: '5. How refunds are paid', p: ['Approved refunds return through the original payment method where possible. How long that takes depends on the method.'] },
      { h: '6. Your statutory rights', p: ['This policy does not limit any right you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'Ravunoza4K DMCA & Copyright Policy: Notices, Counter-Notices',
    metaDescription: 'Ravunoza4K DMCA and copyright policy: how rights holders send a notice, what it has to contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with Ravunoza4K, and how counter-notices are dealt with.',
    sections: [
      { h: '1. Where we stand', p: ['Ravunoza4K respects the rights of content owners and expects customers to do likewise. We read every copyright notice and act on valid ones, which can mean removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['The physical or electronic signature of the rights holder or of a person allowed to act for them', 'A description of the copyrighted work you believe was infringed', 'The material or channel in question, described closely enough for us to find it', 'Your full name, postal address, phone number and email address', 'A statement that you believe in good faith that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed in error, you can send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed by mistake, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels on this website belong to their owners and appear only to describe [compatibility](/devices/). Naming them does not imply endorsement.'] },
    ],
  },
};
