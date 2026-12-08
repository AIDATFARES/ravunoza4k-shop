import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ravunoza4K Reseller Panel: IPTV Credit Packs from $399';
const description =
  'Ravunoza4K reseller program: credit packs from $399, a personal panel and your own prices. Resell the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Create client lines', text: 'Add a client in a few clicks, pick the length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew ahead of time', text: 'Extend active lines before they expire so no client ever loses a channel.' },
  { icon: 'doc', title: 'Every login type', text: 'Issue Xtream Codes, an M3U playlist or a MAG portal, whichever fits your client’s device.' },
  { icon: 'coins', title: 'Your balance at a glance', text: 'Check the credits you have left and what a new line costs before you create it.' },
  { icon: 'gift', title: 'Trial lines', text: 'Let prospects try the service briefly before paying, just as Ravunoza4K does for its own customers.' },
  { icon: 'chat', title: 'A team backing you', text: 'Write to the Ravunoza4K team on WhatsApp 24/7 for whatever the panel does not answer.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Request a demo', text: 'Watch the panel at work and ask your questions before spending anything.' },
  { title: 'Pick a credit pack', text: 'Choose a pack below and send the request on WhatsApp.' },
  { title: 'Receive your login', text: 'We confirm the payment and send your reseller access.' },
  { title: 'Create the first line', text: 'Set up a client line, share the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell Ravunoza4K to your own customers"
        lead="Resellers get a personal panel and a credit balance. You create and renew client lines and set your own prices. Your clients receive the same 50,000+ channels, 4K streams and [setup guides](/installation/) as our direct customers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits turn into client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits come off your balance when you create or renew a line, so you know your cost before each sale.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Credits used per client line">
            <table className="compare-table">
              <caption>Credits used per client line</caption>
              <thead>
                <tr>
                  <th scope="col">Line length</th>
                  <th scope="col">1 screen</th>
                  <th scope="col">2 screens</th>
                  <th scope="col">3 screens</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Pick your starting balance" id="packs-title">
            Bigger packs make each credit cheaper. Every pack is confirmed and paid for inside the WhatsApp chat.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Work out your margin" id="calc-title">
            Enter how many one-screen clients you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What you can do in the panel" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first client in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">regular plans</Link> fit better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Questions from resellers" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start reselling Ravunoza4K"
        text="Request a demo or buy your first credit pack on WhatsApp. We answer day and night."
        primary={{ href: '#packs', label: 'View credit packs' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Write to the reseller team"
      />
    </>
  );
}
