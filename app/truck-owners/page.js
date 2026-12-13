import { meta } from '../../lib/data';
import { Hero } from '../../components/Site';
import Quote from '../../components/Quote';
import Link from 'next/link';
export const metadata = meta('Truck Owner Registration India', 'Truck owner registration in India for commercial vehicle operators seeking load enquiries. Share vehicle capacity, preferred routes and contact details with us.', '/truck-owners');
export default function Page() {
  return <>
    <Hero title="Truck owner registration" subtitle="Connect with our freight enquiry network." kicker="PARTNER WITH US" />
    <section className="wrap section split">
      <div>
        <h2>Share your vehicle details</h2>
        <p>Independent truck owners and fleet operators can send their vehicle type, payload and preferred routes. Enquiries do not guarantee loads or income.</p>
        <h2>Verification before dispatch</h2>
        <p>Keep valid vehicle registration, permit, insurance and driver documentation ready. Commercial terms must be agreed before accepting a shipment.</p>
        <Link href="/services">Explore freight categories ↗</Link>
      </div>
      <Quote owner />
    </section>
  </>;
}
