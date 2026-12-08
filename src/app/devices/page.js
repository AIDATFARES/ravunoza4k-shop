import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ravunoza4K Devices: Firestick, Smart TV, MAG, Phone & PC';
const description =
  'Ravunoza4K runs on Firestick, Samsung and LG TV, Android TV, Apple TV, MAG, phones, Windows and Mac: the best IPTV subscription with 50,000+ channels in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that run Ravunoza4K"
        lead="Ravunoza4K plays in player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can run it. Find yours below, see which app store it uses and open its [setup guide](/installation/). One plan covers every device, and the screen count sets how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Your device is missing? Anything that runs a player with Xtream Codes or M3U support should work. <Link href="/contact/">Ask the team</Link> before you order, or read about{' '}
            the <Link href="/support/getting-started/#login-types">IPTV login types</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsure which device to choose?"
        text="Tell the [Ravunoza4K team](/contact/) what is plugged into your TV and we will point to the smoothest option. The [login types article](/support/getting-started/#login-types) compares them as well."
        primary={{ href: '/installation/', label: 'Browse the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
