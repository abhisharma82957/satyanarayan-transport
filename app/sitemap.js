import { site, cities, services } from '../lib/data';
import { posts } from '../lib/blog';
export default function sitemap() { return [...['', '/about', '/services', '/locations', '/blog', '/contact', '/truck-owners', '/privacy'].map(p => ({ url: site + p })), ...cities.map(c => ({ url: site + '/locations/' + c.slug })), ...services.map(s => ({ url: site + '/services/' + s.slug })), ...posts().map(p => ({ url: site + '/blog/' + p.slug, lastModified: p.date }))]; }
