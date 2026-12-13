import { services, meta } from '../../../lib/data';
import { Hero, CTA } from '../../../components/Site';
import Quote from '../../../components/Quote';
import Link from 'next/link';
import { notFound } from 'next/navigation';
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }) { const { slug } = await params; const s = services.find(x => x.slug === slug); return s ? meta(s.name + ' India', `${s.name} in India for business shipments and commercial cargo. Share pickup, delivery and cargo details to request a suitable vehicle and freight quote.`, '/services/' + slug) : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if(!s)
    notFound();
  return <>
    <Hero title={s.name + ' in India'} subtitle={s.summary} kicker="FREIGHT SERVICES" />
    <section className="wrap section split">
      <article>
        <h2>Plan your {s.name.toLowerCase()} enquiry</h2>
        <p>
          {s.detail}
        </p>
        <h2>What affects freight pricing?</h2>
        <p>Distance, cargo weight, vehicle body type, tolls, loading access and dispatch timing can affect the quote. Ask for a written breakdown and confirm whether taxes and waiting charges are included.</p>
        <h2>Booking and dispatch</h2>
        <p>Share your requirements, discuss available carrier options, and verify the vehicle and carrier documentation before agreeing to dispatch. Delivery timelines and liability must be agreed with the carrier.</p>
        <p>Explore <Link href="/locations">transport services by city</Link> or <Link href="/contact">request a freight quote</Link>.</p>
      </article>
      <Quote />
    </section>
    <CTA />
  </>;
}
