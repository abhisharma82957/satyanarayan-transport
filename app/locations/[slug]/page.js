import { cities, services, meta } from '../../../lib/data';
import { Hero, CTA } from '../../../components/Site';
import Quote from '../../../components/Quote';
import Link from 'next/link';
import { notFound } from 'next/navigation';
export function generateStaticParams() { return cities.map(c => ({ slug: c.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }) {
  const { slug } = await params; const c = cities.find(x => x.slug === slug); if(!c)
    return {}; return meta('Transport Services in ' + c.name, `Transport services in ${c.name} for commercial goods and industrial cargo. Request truck booking quotes for local and intercity road freight across India.`, '/locations/' + slug);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const c = cities.find(x => x.slug === slug);
  if(!c)
    notFound();
  const related = cities.filter(x => x.slug !== slug).slice(0, 4);
  return <>
    <Hero title={'Transport Services in ' + c.name} subtitle={'Truck booking and goods transportation enquiries for ' + c.name + ', ' + c.state + '.'} kicker={c.name.toUpperCase()} />
    <section className="wrap section split">
      <article>
        <span className="eyebrow">CITY FREIGHT GUIDE</span>
        <h2>Goods transportation in {c.name}</h2>
        <p>Businesses planning shipments in {c.name} can request road freight coordination for {c.cargo}. Share your exact pickup point, delivery address and cargo dimensions so vehicle requirements can be assessed.</p>
        <h2>Commercial areas to consider</h2>
        <p>{c.areas} are useful reference points when describing pickup or delivery locations around {c.name}. These are not company branch addresses. Check truck access, loading hours and local restrictions with your premises before dispatch.</p>
        <h2>Choose a suitable truck</h2>
        <p>For larger shipments, explore <Link href="/services/full-truck-load">full truck load transport</Link>. For smaller consignments, ask about shared freight options and handling requirements. Freight depends on distance, vehicle size, cargo and availability.</p>
        <h2>Before booking in {c.name}</h2>
        <p>Confirm the carrier, vehicle documents, payment terms, loading responsibilities and proof of delivery. Our office city is New Delhi; service enquiries for {c.name} are subject to carrier availability.</p>
      </article>
      <Quote city={c.name} />
    </section>
    <section className="light">
      <div className="wrap section">
        <h2>Other transport locations</h2>
        <div className="citygrid">
          {related.map(x => <Link key={x.slug} href={'/locations/' + x.slug}>{x.name} ↗</Link>)}
        </div>
        <Link href="/locations">All locations ↗</Link>
      </div>
    </section>
    <CTA />
  </>;
}
