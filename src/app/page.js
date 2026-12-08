import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterMarquee from '@/components/PosterMarquee';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'Ravunoza4K · 4K IPTV Provider, 50,000+ Live Channels';
const description =
  'Ravunoza4K is a 4K IPTV provider and the best IPTV subscription for the USA, Canada and Europe: 50,000+ channels, 200,000+ VOD, a free trial and 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, soft dark overlay, centred copy */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/hero-seniors-match.webp"
          alt="Two older men cheering a football match on a grey sofa with a foam finger and a ball, watching live sport with a Ravunoza4K IPTV subscription"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV from ${homeFrom} for 3 months` : 'The Ravunoza4K IPTV service'}
          </p>
          <h1 id="hero-title">
            Ravunoza4K: 4K IPTV for match nights, movie nights and everything between
          </h1>
          <p className="lead">
            Ravunoza IPTV opens <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD films and series on the <Link href="/devices/">TV, stick or phone you already have</Link>, in up to 4K and on servers with 99.9% uptime. Each device has its own <Link href="/installation/">setup guide</Link>, and a free trial lets you check everything first.
          </p>
          <div className="btn-row btn-row--center">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              Compare the plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Facts strip: the only section between hero and plans */}
      <section className="specs" aria-label="Ravunoza4K at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Pick a Ravunoza4K plan and start watching" id="plans-title">
            Every plan opens the whole [channel line-up](/channels/), the VOD library, 4K and Full HD, the EPG guide and [24/7 support](/support/). Choose 3, 6 or 12 months, and the longer plans cost less per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Movies & series poster strip */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="On demand" title="A VOD library with 200,000+ films and series" id="vod-title">
            New releases, long-running shows and whole box sets sit next to live TV in the same app. A few of the posters you will meet in the [VOD library](/channels/) are drifting by below.
          </SectionHead>
          <PosterMarquee />
        </div>
      </section>

      {/* Player screenshot showcase */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player interface" title="What the Ravunoza4K player looks like" id="gallery-title">
            Real captures from a player app: live sport beside its schedule, network and local stations, premium drama, films and full series. It all comes with one [Ravunoza4K plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see these on your own TV?</p>
              <p>Look at the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask if a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">See the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps from order to first channel" id="how-title">
            No installer, no dish on the wall and no box to rent. A [supported device](/devices/) and a home internet line are enough.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What is inside" title="Live TV and VOD, sorted so you find things fast" id="cats-title">
            Sport, films, news, family and world TV each get their own corner, so tonight’s match or the next episode is a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already own" id="devices-title">
            Use it on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, a tablet or a computer. Each has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">Every supported device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Open the setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Reseller program</span>
              <h2 id="resell-title">Run your own IPTV business with Ravunoza4K</h2>
              <p className="lead">
                Buy credits in bulk, create client lines in your own panel and set your own prices. One credit covers one month of one connection, and packs begin at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">See the reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>A personal panel</strong> for creating, renewing and tracking client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> of {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A margin calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>A direct WhatsApp line</strong> to the Ravunoza4K team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="What people ask before subscribing" id="faq-title">
              Quick answers to the most common questions. The [full FAQ](/faq/) and the [support centre](/support/) go further.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Write to the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two long reads before you decide" id="blog-title">
            Practical, in-depth articles from the team: a free trial checklist and a 4K picture guide. All of them live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Make the next match night a 4K one"
        text="Pick a plan now, or [ask for a free trial](/free-trial/) and judge the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See the plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Ask for a free trial"
      />
    </>
  );
}
