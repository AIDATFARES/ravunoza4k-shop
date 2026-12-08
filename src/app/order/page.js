import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'Ravunoza4K Order: Buy a 4K IPTV Plan Online';
const description =
  'Ravunoza4K order form for the best IPTV subscription: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 50,000+ channels in all.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your Ravunoza4K order"
        lead="Select a plan, the screens and your device, and the WhatsApp message writes itself. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? Look at [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
