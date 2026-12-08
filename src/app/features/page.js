import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ravunoza4K Features: 4K Streams, EPG Guide & 3 Screens';
const description =
  'Ravunoza4K features of the best IPTV subscription: 50,000+ channels, 200,000+ VOD, 4K, an EPG guide, three login types and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV and a guide that is easy to read',
    text: 'Each channel carries its logo and the programme on air, and groups follow type and country. Move between sport, news and entertainment with the remote and keep your favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/rvz-abc-morning-show.webp',
    alt: 'Ravunoza4K player listing local network stations by city, with a morning show on air and the guide timeline underneath',
    w: 1920,
    h: 980,
  },
  {
    eyebrow: 'On demand',
    title: '200,000+ VOD titles for when live TV is not enough',
    text: 'Films and series sit in their own sections with posters and ratings. Episodes follow the season order, and most players pick up at the minute you left off.',
    points: ['Films and complete series', 'Posters, ratings and plot notes', 'Resume playback in most apps'],
    image: '/images/player/rvz-netflix-4k-series.webp',
    alt: 'Ravunoza4K 4K series category: rows of posters with year and rating',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live sport',
    title: 'A game on every evening',
    text: 'Basketball, hockey, baseball, football and motorsport each have their own groups, and many games get a dedicated channel, so the one you want is quick to find.',
    points: ['Sports networks plus single-game channels', 'Start times shown in the guide', 'Up to 3 screens, so two people can follow different games'],
    image: '/images/player/rvz-nba-summer-league.webp',
    alt: 'Ravunoza4K player with a basketball game on its own channel beside the sports channel list',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with Ravunoza4K"
        lead="A Ravunoza4K subscription bundles live TV, an on-demand library, a TV guide and three login types. This page explains what each means in daily use, so you know what is included before you compare [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            All eight come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Sign in in three different ways" id="login-title">
            We send the login that suits your device. The [login types article](/support/getting-started/#login-types) explains all three.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address with a username and password. It brings in the groups, the EPG and the VOD library in one go, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U playlist</h3><p>A single web link that almost every player accepts, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try each feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or head straight for the plans."
        primary={{ href: '/pricing/', label: 'Pick my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
