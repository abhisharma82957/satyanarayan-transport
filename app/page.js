import Link from 'next/link';
import Image from 'next/image';
import { meta } from '../lib/data';
import { ServiceGrid, CityGrid, CTA } from '../components/Site';
import Quote from '../components/Quote';
export const metadata = meta('Transport Services in India', 'Transport services in India for business goods, industrial cargo and intercity truck booking. Request commercial road freight quotes from our New Delhi office.', '/');
export default function Home() {
  return <>
    <section className="homehero">
      <div className="wrap herogrid">
        <div>
          <span className="eyebrow">STYANARAYAN TRANSPORT · NEW DELHI</span>
          <h1>Moving goods.<br /><em>Connecting India.</em></h1>
          <p>Transport services in India for manufacturers, wholesalers and businesses. Connect with road freight options for your next commercial shipment.</p>
          <div className="actions">
            <Link className="btn primary" href="/contact">Book a truck enquiry ↗</Link>
            <Link className="btn outline" href="/truck-owners">Register your truck</Link>
          </div>
          <div className="herofoot">Full truck load · Part load · Intercity freight</div>
        </div>
        <div className="heroart">
          <Image src="/logo.png" alt="Styanarayan Transport truck and road brand artwork" width={1536} height={1024} priority />
          <div className="artlabel">ROAD FREIGHT / BUSINESS LOGISTICS</div>
        </div>
      </div>
    </section>
    <div className="strip">
      <div className="wrap stats">
        <div>
          <b>22</b>
          <span>City enquiry pages</span>
        </div>
        <div>
          <b>6</b>
          <span>Freight categories</span>
        </div>
        <div>
          <b>FTL / PTL</b>
          <span>Flexible load options</span>
        </div>
        <div>
          <b>New Delhi</b>
          <span>Office city</span>
        </div>
      </div>
    </div>
    <section className="wrap section">
      <span className="eyebrow">OUR SERVICES</span>
      <h2>Road transport for every business need</h2>
      <p className="lead">Explore our <Link href="/services">goods transportation services</Link> and choose the right freight enquiry for your cargo.</p>
      <ServiceGrid />
    </section>
    <section className="light">
      <div className="wrap section split">
        <div>
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>From pickup to delivery planning</h2>
          <div className="steps">
            {[['01', 'Share your load', 'Provide cargo weight, route and dispatch date.'], ['02', 'Discuss vehicle options', 'Confirm availability, freight and written terms.'], ['03', 'Coordinate dispatch', 'Verify documents and agree on delivery proof with the carrier.']].map(([n, t, d]) => <div key={n}>
              <b>
                {n}
              </b>
              <div>
                <h3>
                  {t}
                </h3>
                <p>
                  {d}
                </p>
              </div>
            </div>)}
          </div>
        </div>
        <Quote />
      </div>
    </section>
    <section className="wrap section">
      <span className="eyebrow">CITY NETWORK</span>
      <h2>Explore transport services by city</h2>
      <p className="lead">Request freight coordination across major commercial centres. Availability is confirmed individually.</p>
      <CityGrid limit={12} />
      <Link className="btn dark" href="/locations">View all cities ↗</Link>
    </section>
    <section className="light">
      <div className="wrap section split">
        <div>
          <span className="eyebrow">FOR TRUCK OWNERS</span>
          <h2>Put your vehicle to work</h2>
          <p>Share your vehicle type, preferred routes and capacity to discuss suitable load enquiries.</p>
        </div>
        <Link className="btn dark" href="/truck-owners">Join the truck network ↗</Link>
      </div>
    </section>
    <CTA />
  </>;
}
