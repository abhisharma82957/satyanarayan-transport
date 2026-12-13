import { posts } from '../../../lib/blog';
import { meta } from '../../../lib/data';
import { Hero, CTA } from '../../../components/Site';
import Link from 'next/link';
import { notFound } from 'next/navigation';
export function generateStaticParams() { return posts().map(p => ({ slug: p.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }) { const { slug } = await params; const p = posts().find(x => x.slug === slug); return p ? meta(p.title, p.description, '/blog/' + slug) : {}; }
export default async function Page({ params }) {
  const { slug } = await params;
  const p = posts().find(x => x.slug === slug);
  if(!p)
    notFound();
  return <>
    <Hero title={p.title} subtitle={p.description} kicker="BLOG" />
    <article className="wrap section reading">
      <p className="eyebrow">{p.date} · STYANARAYAN TRANSPORT</p>
      {p.sections.map((s, i) => <section key={i}>
        <h2>
          {s.heading}
        </h2>
        <p>
          {s.text}
        </p>
      </section>)}
      <p>Explore <Link href="/services">road freight services</Link> or return to our <Link href="/blog">transport blog</Link>.</p>
    </article>
    <CTA />
  </>;
}
