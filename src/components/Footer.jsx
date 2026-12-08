import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Not sure which plan fits your home?</p>
            <p>Send us your device and the channels you follow. A real person answers on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Ravunoza4K</Link> is a 4K IPTV provider: <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD films and series on the TV, stick, phone or computer you own already. <Link href="/pricing/">Plans from $35</Link> and a <Link href="/support/">support team</Link> that is online around the clock.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Ravunoza4K. All rights reserved.</p>
          <p>Names of devices, apps and channels belong to their owners and appear only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
