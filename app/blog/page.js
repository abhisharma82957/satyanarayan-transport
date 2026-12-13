import { posts } from '../../lib/blog';
import { meta } from '../../lib/data';
import { Hero, CTA } from '../../components/Site';
import Link from 'next/link';
export const metadata = meta('Transport and Logistics Blog India', 'Transport and logistics blog for Indian businesses. Learn about truck booking, freight quotations, cargo planning and road freight before your next shipment.', '/blog');
export default function Page() {
  return <>
    <Hero title="Transport and logistics blog" subtitle="Practical guides for business freight and truck booking." kicker="INSIGHTS" />
    <section className="wrap section">
      <div className="cards">
        {posts().map(p => <Link className="tile" key={p.slug} href={'/blog/' + p.slug}>
          <span className="eyebrow">FREIGHT GUIDE · {p.date}</span>
          <h2>
            {p.title}
          </h2>
          <p>
            {p.description}
          </p>
          <strong>Read article ↗</strong>
        </Link>)}
      </div>
      <p>Explore our <Link href="/services">goods transport services</Link>.</p>
    </section>
    <CTA />
  </>;
}
