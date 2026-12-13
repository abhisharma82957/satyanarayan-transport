import { meta } from '../../lib/data';
import { Hero, CTA } from '../../components/Site';
import Link from 'next/link';
export const metadata = meta('Road Transport Company New Delhi', 'Road transport company in New Delhi connecting business freight enquiries with truck owners. Explore commercial cargo, vehicle options and intercity transport.', '/about');
export default function Page() {
  return <>
    <Hero title="About Styanarayan Transport" subtitle="Connecting businesses with road freight options." kicker="ABOUT US" />
    <section className="wrap section reading">
      <h2>A transport coordination business</h2>
      <p>Styanarayan Transport is based in New Delhi and focuses on connecting businesses that need goods transportation with suitable truck owners and carriers. Our approach is to understand cargo requirements before discussing vehicle options and freight terms.</p>
      <h2>Our approach to road freight</h2>
      <p>We aim to make freight enquiries straightforward, with clear cargo details, carrier verification and agreed commercial terms. We do not claim to own a fleet or operate physical branches in every listed city.</p>
      <p>Explore our <Link href="/services">transport services</Link> or <Link href="/truck-owners">register your truck</Link>.</p>
    </section>
    <CTA />
  </>;
}
