export const brand = 'Styanarayan Transport';
export const phone = '8295754197';
export const email = 'abhisharma82957@gmail.com';
export const site = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
export const cities = [
  ['Delhi', 'Delhi NCR', 'Kundli, Bawana and Okhla', 'industrial goods and wholesale distribution'],
  ['Mumbai', 'Maharashtra', 'Bhiwandi, Navi Mumbai and Thane', 'warehouse and commercial consignments'],
  ['Bangalore', 'Karnataka', 'Peenya, Bommasandra and Electronic City', 'engineering goods and commercial stock'],
  ['Pune', 'Maharashtra', 'Chakan, Pimpri and Talegaon', 'automotive components and machinery'],
  ['Hyderabad', 'Telangana', 'Jeedimetla, Patancheru and Medchal', 'manufacturing and packaged goods'],
  ['Chennai', 'Tamil Nadu', 'Ambattur, Sriperumbudur and Oragadam', 'industrial and automotive cargo'],
  ['Ahmedabad', 'Gujarat', 'Vatva, Naroda and Sanand', 'textiles and engineering goods'],
  ['Kolkata', 'West Bengal', 'Dankuni, Howrah and Dhulagarh', 'wholesale and industrial consignments'],
  ['Surat', 'Gujarat', 'Sachin, Pandesara and Hazira', 'textiles and industrial supplies'],
  ['Jaipur', 'Rajasthan', 'Sitapura, VKI and Bagru', 'handicrafts and commercial goods'],
  ['Lucknow', 'Uttar Pradesh', 'Amausi, Transport Nagar and Chinhat', 'retail distribution and packaged goods'],
  ['Chandigarh', 'Chandigarh Tricity', 'Mohali, Panchkula and Industrial Area', 'commercial and manufacturing cargo'],
  ['Ludhiana', 'Punjab', 'Focal Point, Dhandari and Industrial Area', 'hosiery and engineering goods'],
  ['Indore', 'Madhya Pradesh', 'Pithampur, Sanwer and Dewas', 'industrial supplies and packaged goods'],
  ['Nagpur', 'Maharashtra', 'Hingna, Butibori and MIHAN', 'regional distribution and industrial cargo'],
  ['Gurgaon', 'Haryana', 'Manesar, Udyog Vihar and Bilaspur', 'automotive and warehouse cargo'],
  ['Noida', 'Uttar Pradesh', 'Greater Noida, Surajpur and Sector 63', 'electronics and commercial stock'],
  ['Sonipat', 'Haryana', 'Kundli, Rai and Barhi', 'food products and manufacturing cargo'],
  ['Faridabad', 'Haryana', 'Ballabgarh, Sector 24 and IMT', 'engineering and industrial goods'],
  ['Kochi', 'Kerala', 'Kalamassery, Aluva and Eloor', 'commercial and packaged cargo'],
  ['Coimbatore', 'Tamil Nadu', 'SIDCO, Sulur and Kurichi', 'textile machinery and engineering goods'],
  ['Vadodara', 'Gujarat', 'Makarpura, Savli and Nandesari', 'industrial components and packaged goods']
].map(([name, state, areas, cargo]) => ({ name, state, areas, cargo, slug: name.toLowerCase() }));
export const services = [
  ['full-truck-load', 'Full Truck Load', 'Dedicated vehicle enquiries for larger consignments.', 'Confirm payload, body length, loading method and delivery window before booking.'],
  ['part-load', 'Part Load Transport', 'Shared vehicle enquiries for smaller commercial consignments.', 'Confirm dimensions, packaging, handling and consolidation schedule before accepting a quote.'],
  ['industrial-goods', 'Industrial Goods Transport', 'Road freight coordination for manufacturing and factory cargo.', 'Share machine dimensions, weight, loading equipment and any special handling requirements.'],
  ['container-transport', 'Container Transport', 'Closed-body truck enquiries for goods requiring covered road transport.', 'Confirm internal dimensions, payload and loading access; this service refers to road vehicles, not ocean freight.'],
  ['intercity-transport', 'Intercity Transport', 'City-to-city commercial goods movement enquiries.', 'Provide exact pickup and delivery locations, route restrictions and dispatch date.'],
  ['commercial-truck-booking', 'Commercial Truck Booking', 'Vehicle sourcing enquiries for business shipments.', 'Select a suitable pickup, rigid truck or closed-body vehicle based on actual cargo requirements.']
].map(([slug, name, summary, detail]) => ({ slug, name, summary, detail }));
export function meta(keyword, description, path = '/') {
  const suffixes = [' | Styanarayan Transport', ' | Road Freight & Truck Booking India', ' | Goods Transport & Freight Enquiries India'];
  let title = suffixes.map(s => keyword + s).find(s => s.length >= 50 && s.length <= 60) || (keyword + ' | India Freight Booking').slice(0, 60).trim();
  if(title.length < 50)
    title = (title + ' Services India').slice(0, 60);
  let desc = description.trim();
  const extras = [' Request a freight quote today.', ' Contact our New Delhi office.', ' Share your shipment details.', ' Ask for a quote.'];
  for(const extra of extras)
    if(desc.length < 150 && desc.length + extra.length <= 160)
      desc += extra;
  if(desc.length < 150 || desc.length > 160) {
    const candidates = [' Compare vehicle options and request a freight quote for your next business shipment.', ' Share cargo weight, pickup and delivery details to request a suitable truck and freight quote.', ' Request a truck quote with pickup, delivery, cargo weight and dispatch details.'];
    const base = description.split('. ')[0].replace(/\.$/, '') + '.';
    const match = candidates.map(x => base + x).find(x => x.length >= 150 && x.length <= 160);
    if(match)
      desc = match;
  }
  return { title, description: desc, alternates: { canonical: site + path }, openGraph: { title, description: desc, url: site + path, siteName: brand, type: 'website', images: [site + '/logo.png'] } };
}
export const wa = (message) => 'https://wa.me/91' + phone + '?text=' + encodeURIComponent(message);
