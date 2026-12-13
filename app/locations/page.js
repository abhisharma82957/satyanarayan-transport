import { meta } from '../../lib/data';
import { Hero, CityGrid, CTA } from '../../components/Site';
import Link from 'next/link';
export const metadata = meta('Goods Transport Locations in India', 'Goods transport locations in India include Delhi, Mumbai, Bangalore and other major cities. Explore city freight options and request a truck booking quote.', '/locations');
export default function Page() {
  return <>
    <Hero title="Goods transport locations in India" subtitle="Explore city-specific road freight and truck booking enquiries." kicker="LOCATIONS" />
    <section className="wrap section">
      <h2>Find your pickup city</h2>
      <p>Choose a city to explore local cargo requirements and <Link href="/services">transport services</Link>.</p>
      <CityGrid />
    </section>
    <CTA />
  </>;
}
