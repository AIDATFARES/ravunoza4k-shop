import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'Ravunoza4K on Firestick and Fire TV: pick a player in the Amazon Appstore, sign in once and open 50,000+ channels in up to 4K. Short steps, 24/7 WhatsApp help.',
  'android-tv': 'Ravunoza4K on Android TV and Google TV: add a Google Play player, type your login and play live TV and 200,000+ VOD titles on the big screen.',
  'samsung-tv': 'Ravunoza4K on a Samsung Smart TV with no extra box: choose a player in Samsung Apps, connect your playlist and watch 4K channels with the EPG.',
  'lg-tv': 'Ravunoza4K on an LG webOS TV: install a player, link your playlist and stream sport, news and films with no extra hardware, plus quick fixes.',
  'apple-tv': 'Ravunoza4K on Apple TV: get a player from the App Store, sign in with the Siri Remote and watch live channels and 4K films on tvOS.',
  mag: 'Ravunoza4K on a MAG box: send the MAC address, enter the portal URL, restart and the channel list loads with the EPG. Error fixes included.',
  iphone: 'Ravunoza4K on iPhone and iPad: install a player, sign in and take live TV and series along, then AirPlay to the TV at home. A quick setup.',
  android: 'Ravunoza4K on Android phones and tablets: install a Google Play player, sign in and watch anywhere, or cast to your TV with one tap.',
  windows: 'Ravunoza4K on a Windows PC: use a Microsoft Store player or VLC with your M3U link for live TV and 4K films. Steps plus fixes for common errors.',
  mac: 'Ravunoza4K on a Mac: make a MacBook or iMac your TV with a native player or VLC, 50,000+ live channels and a 200,000+ title VOD library.',
};

const guideTitle = (name) => {
  const long = `Ravunoza4K on ${name}: Step-by-Step Setup`;
  return long.length <= 60 ? long : `Ravunoza4K on ${name}: Setup`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `Ravunoza4K setup guide for ${g.device.seoName || g.device.name}: add a player, enter your login and start watching the best IPTV subscription, with 24/7 help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Go to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Get live help on WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>What to prepare</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Ravunoza4K on {g.device.short}, step by step</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} trouble and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} questions</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or look through the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Open WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Other devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Also useful</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Plans and prices</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/#login-types">Xtream, M3U and MAG logins explained</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready for Ravunoza4K on ${g.device.short}?`}
        text="Choose a [Ravunoza4K plan](/pricing/) or ask for a [free trial](/free-trial/). The login reaches you on WhatsApp once your line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
