'use client';
import { useState } from 'react';
export default function Quote({ owner = false, city = '' }) {
  const [sent, setSent] = useState(false);
  function submit(e) { e.preventDefault(); const data = new FormData(e.currentTarget); const message = (owner ? 'Truck owner registration enquiry' : 'Freight quote enquiry') + '\n' + Array.from(data.entries()).map(([k, v]) => k + ': ' + v).join('\n'); window.open('https://wa.me/918295754197?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer'); setSent(true); }
  return <form className="quote" onSubmit={submit}>
    <span className="eyebrow">
      {owner ? 'JOIN OUR NETWORK' : 'REQUEST A QUOTE'}
    </span>
    <h2>
      {owner ? 'Register your truck' : 'Tell us about your load'}
    </h2>
    <div className="fields">
      <label>Name<input name="Name" required placeholder="Your name" /></label>
      <label>Phone<input name="Phone" type="tel" required pattern="[0-9+ ()-]{10,16}" placeholder="Mobile number" /></label>
      <label>
        {owner ? 'Base city' : 'Pickup city'}
        <input name={owner ? 'Base city' : 'Pickup'} required defaultValue={city} placeholder="New Delhi" />
      </label>
      <label>
        {owner ? 'Preferred route' : 'Delivery city'}
        <input name={owner ? 'Route' : 'Delivery'} required placeholder="Mumbai" />
      </label>
      <label>Vehicle type<select name="Vehicle">
        <option>Not sure / discuss</option>
        <option>Mini truck</option>
        <option>14–17 ft truck</option>
        <option>Heavy truck</option>
        <option>32 ft container</option>
      </select></label>
      <label>
        {owner ? 'Payload capacity' : 'Cargo weight'}
        <input name="Weight" required placeholder="e.g. 5 tonnes" />
      </label>
    </div>
    <label>Additional details<textarea name="Details" placeholder="Cargo type, date, dimensions or vehicle details" rows="3" /></label>
    <button className="btn primary" type="submit">Continue on WhatsApp ↗</button>
    <small>Opens WhatsApp with your details. Send the message to submit your enquiry. No booking is confirmed automatically.</small>
    {sent && <p>Complete the enquiry by pressing Send in WhatsApp.</p>}
  </form>;
}
