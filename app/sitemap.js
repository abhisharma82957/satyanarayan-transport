export default function sitemap() {

  const domain = 'https://satyanarayan-transport.vercel.app';

  const mainPages = [
    '',
    '/about',
    '/services',
    '/locations',
    '/blog',
    '/contact',
    '/truck-owners',
    '/privacy'
  ];

  const cities = [
    'delhi',
    'mumbai',
    'bangalore',
    'pune',
    'hyderabad',
    'chennai',
    'ahmedabad',
    'kolkata',
    'surat',
    'jaipur',
    'lucknow',
    'chandigarh',
    'ludhiana',
    'indore',
    'nagpur',
    'gurgaon',
    'noida',
    'sonipat',
    'faridabad',
    'kochi',
    'coimbatore',
    'vadodara'
  ];

  const services = [
    'full-truck-load',
    'part-load-transport',
    'industrial-goods-transport',
    'container-transport',
    'intercity-transport',
    'commercial-truck-booking'
  ];

  const blogs = [
    'full-truck-load-vs-part-load',
    'how-to-book-a-truck',
    'transport-services-in-delhi'
  ];

  return [

    ...mainPages.map((page) => ({
      url: `${domain}${page}`
    })),

    ...cities.map((city) => ({
      url: `${domain}/locations/${city}`
    })),

    ...services.map((service) => ({
      url: `${domain}/services/${service}`
    })),

    ...blogs.map((blog) => ({
      url: `${domain}/blog/${blog}`
    }))

  ];
}
