import { meta, phone, email } from '../../lib/data';
import { Hero } from '../../components/Site';
import Quote from '../../components/Quote';
import Link from 'next/link';
export const metadata = meta('Truck Booking Contact New Delhi', 'Truck booking contact in New Delhi for business freight and goods transportation enquiries. Share your pickup, delivery and cargo details to request a quote.', '/contact');
export default function Page() {
  return <>
    <Hero title="Contact us for truck booking" subtitle="Tell us about your next shipment." kicker="CONTACT" />
    <section className="wrap section split">
      <div>
        <h2>Styanarayan Transport</h2>
        <p>Office city: New Delhi, India</p>
        <p>Phone: <a href={'tel:+91' + phone}>+91 {phone}</a></p>
        <p>Email: <a href={'mailto:' + email}>
          {email}
        </a></p>
        <p>Explore <Link href="/services">freight services</Link> and <Link href="/locations">city locations</Link> before sending your enquiry.</p>
      </div>
      <Quote />
    </section>
  </>;
}
