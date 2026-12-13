import './globals.css';
import { Header, Footer, WhatsApp } from '../components/Site';
import { site, brand, phone, email } from '../lib/data';

export const metadata = {
  metadataBase: new URL(site),

  icons: {
    icon: '/icon.png'
  },

  verification: {
    google: '3SGiMTVpcCRKIjTvA74FQzv6P84zyPWDkVGk_wsHuls'
  }
};

export default function Layout({ children }) {

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: brand,
    url: site,
    logo: site + '/logo.png',
    email,
    telephone: '+91' + phone,

    address: {
      '@type': 'PostalAddress',
      addressLocality: 'New Delhi',
      addressCountry: 'IN'
    }
  };

  return (
    <html lang="en">
      <body>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c')
          }}
        />

        <Header />

        <main>
          {children}
        </main>

        <Footer />

        <WhatsApp />

      </body>
    </html>
  );
}
