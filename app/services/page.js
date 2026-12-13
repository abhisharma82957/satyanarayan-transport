import { meta } from '../../lib/data';
import { Hero, ServiceGrid, CTA } from '../../components/Site';
import Link from 'next/link';
export const metadata = meta('Goods Transportation Services India', 'Goods transportation services in India for full truck load, part load and industrial freight. Explore vehicle options and request a commercial truck quote.', '/services');
export default function Page() {
  return <>
    <Hero title="Goods transportation services" subtitle="Road freight options for commercial cargo and industrial shipments." kicker="SERVICES" />
    <section className="wrap section">
      <h2>Find the right freight option</h2>
      <p>Explore our services and <Link href="/locations">city transport locations</Link> before requesting a quote.</p>
      <ServiceGrid />
    </section>
    <CTA />
  </>;
}
