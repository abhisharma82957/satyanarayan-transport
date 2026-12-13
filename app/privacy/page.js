import { meta, email } from '../../lib/data';
import { Hero } from '../../components/Site';
import Link from 'next/link';
export const metadata = meta('Transport Enquiry Privacy Policy', 'Transport enquiry privacy policy explains how contact and shipment details are shared when you choose to send a WhatsApp message to Styanarayan Transport.', '/privacy');
export default function Page() {
  return <>
    <Hero title="Privacy policy" subtitle="Information about transport enquiries." kicker="PRIVACY" />
    <section className="wrap section reading">
      <h2>Enquiry information</h2>
      <p>The website form prepares a WhatsApp message on your device. It does not store submissions in a website database. If you send the message, your details are shared with the business through WhatsApp, which has its own privacy terms.</p>
      <h2>Contact and requests</h2>
      <p>Do not include sensitive identity documents in the enquiry form. For questions about information you have sent, email <a href={'mailto:' + email}>
        {email}
      </a>.</p>
      <Link href="/contact">Contact us</Link>
    </section>
  </>;
}
