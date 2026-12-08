import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ravunoza4K Contact: Support on WhatsApp 24/7';
const description =
  'Ravunoza4K contact: message the team on WhatsApp 24/7 to ask about a free trial, a channel check, device setup, the best IPTV subscription plan or reselling.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'How fast we answer', text: `Someone is online ${facts.supportHours || 'around the clock'}, weekends and holidays included.` },
  { icon: 'search', title: 'Need an answer right away?', text: 'Many fixes are already written down in the support centre and the FAQ.', href: '/support/', cta: 'Read the help articles' },
  { icon: 'doc', title: 'What helps us most', text: 'Your device model, the player app you use and a photo of any error. With those three, a single reply is usually enough.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the Ravunoza4K team"
        lead="WhatsApp is the quickest way to reach us, at any hour. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Skip the form</h2>
              <p>Open a WhatsApp chat straight away.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Start a chat</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
