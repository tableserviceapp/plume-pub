import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PuppyMable from '@/components/PuppyMable';
import { SITE_URL } from '@/lib/site';
import { pub } from '@/content/contact';
import { openingHoursSpecification } from '@/content/hours';
import { upcomingDatedEvents } from '@/content/events';

function JsonLd() {
  const sameAs = [pub.socials.instagram, pub.socials.facebook].filter(
    Boolean
  ) as string[];

  const place = {
    '@context': 'https://schema.org',
    '@type': ['BarOrPub', 'Restaurant'],
    '@id': `${SITE_URL}/#pub`,
    name: pub.name,
    url: SITE_URL,
    telephone: pub.phoneIntl,
    email: pub.email,
    servesCuisine: 'British',
    acceptsReservations: true,
    priceRange: '££',
    hasMenu: `${SITE_URL}/#food`,
    image: `${SITE_URL}/images/frontage.jpg`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: pub.address.line1,
      addressLocality: 'Ickleford',
      addressRegion: pub.address.region,
      postalCode: pub.address.postcode,
      addressCountry: pub.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: pub.geo.lat,
      longitude: pub.geo.lng,
    },
    openingHoursSpecification: openingHoursSpecification(),
    sameAs,
  };

  const events = upcomingDatedEvents().map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${e.name} at ${pub.name}`,
    startDate: e.date,
    description: e.description,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: { '@id': `${SITE_URL}/#pub` },
    organizer: { '@type': 'Organization', name: pub.name, url: SITE_URL },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([place, ...events]) }}
    />
  );
}

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd />
      <Header />
      {children}
      <Footer />
      <PuppyMable />
    </>
  );
}
