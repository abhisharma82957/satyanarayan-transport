import Link from 'next/link';
import Image from 'next/image';
import { brand, phone, email, cities, services, wa } from '../lib/data';
export function Header() {
  return <>
    <div className="top">
      <div className="wrap topinner">
        <span>New Delhi, India · Road freight enquiries</span>
        <a href={'tel:+91' + phone}>Call +91 {phone}</a>
      </div>
    </div>
    <header>
      <div className="wrap nav">
        <Link href="/" aria-label={brand}>
          <Image src="/logo.png" alt="Styanarayan Transport logo" width={190} height={110} priority />
        </Link>
        <nav aria-label="Main navigation">
          {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/locations', 'Locations'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([url, name]) => <Link key={url} href={url}>
            {name}
          </Link>)}
        </nav>
        <Link className="btn primary navcta" href="/contact">Get a quote ↗</Link>
      </div>
    </header>
  </>;
}
export function Footer() {
  return <footer>
    <div className="wrap footgrid">
      <div>
        <h2>
          {brand}
        </h2>
        <p>Road freight enquiries and truck booking coordination for businesses across India.</p>
        <p>Office city: New Delhi, India</p>
        <a href={'tel:+91' + phone}>+91 {phone}</a>
        <br />
        <a href={'mailto:' + email}>
          {email}
        </a>
      </div>
      <div>
        <h3>Explore</h3>
        {[['/about', 'About us'], ['/services', 'Services'], ['/locations', 'Locations'], ['/blog', 'Blog'], ['/truck-owners', 'Truck owners'], ['/privacy', 'Privacy']].map(([u, n]) => <Link key={u} href={u}>
          {n}
        </Link>)}
      </div>
      <div>
        <h3>Popular cities</h3>
        {cities.slice(0, 8).map(c => <Link key={c.slug} href={'/locations/' + c.slug}>
          {c.name}
        </Link>)}
      </div>
      <div>
        <h3>Freight services</h3>
        {services.map(s => <Link key={s.slug} href={'/services/' + s.slug}>
          {s.name}
        </Link>)}
      </div>
    </div>
    <div className="wrap copyright">© {new Date().getFullYear()} {brand}. All rights reserved. · Enquiries subject to vehicle availability and agreed terms.</div>
  </footer>;
}
export function Hero({ title, subtitle, kicker = 'ROAD FREIGHT • INDIA' }) {
  return <section className="innerhero">
    <div className="wrap">
      <Link href="/" className="crumb">Home</Link>
      <span className="crumb"> / {kicker}</span>
      <span className="eyebrow">
        {kicker}
      </span>
      <h1>
        {title}
      </h1>
      <p>
        {subtitle}
      </p>
    </div>
  </section>;
}
export function ServiceGrid() {
  return <div className="cards">
    {services.map((s, i) => <Link className="tile" key={s.slug} href={'/services/' + s.slug}>
      <span className="num">0{i + 1}</span>
      <h3>
        {s.name}
      </h3>
      <p>
        {s.summary}
      </p>
      <strong>Explore service ↗</strong>
    </Link>)}
  </div>;
}
export function CityGrid({ limit }) {
  return <div className="citygrid">
    {cities.slice(0, limit || cities.length).map(c => <Link key={c.slug} href={'/locations/' + c.slug}>
      <span>
        <b>
          {c.name}
        </b>
        <small>
          {c.state}
        </small>
      </span>
      <span>↗</span>
    </Link>)}
  </div>;
}
export function CTA() {
  return <section className="cta">
    <div className="wrap split">
      <div>
        <span className="eyebrow">LET'S MOVE YOUR BUSINESS</span>
        <h2>Have a shipment to plan?</h2>
        <p>Share your route and cargo details to request a suitable vehicle and freight quote.</p>
      </div>
      <Link className="btn primary" href="/contact">Request a quote ↗</Link>
    </div>
  </section>;
}
export function WhatsApp() { return <a className="floating" href={wa('Hello, I need a transport quote.')} aria-label="Enquire on WhatsApp">WhatsApp ↗</a>; }
