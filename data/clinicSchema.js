/* The clinic for JSON-LD. Every page points to this one @id.
   No rating and no founding date: neither is confirmed. */
import { SITE, WEEK, OPENING } from './siteData';
import { TEAM } from './team';

export const CLINIC_ID = `${SITE.url}/#clinic`;
export const doctorId = (slug) => `${SITE.url}/aerzte/${slug}#person`;

/* Short version, used as provider or employer on the inner pages */
export const CLINIC = {
  '@type': 'MedicalClinic',
  '@id': CLINIC_ID,
  name: SITE.name,
  url: SITE.url,
  telephone: '+41 55 246 18 55',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.addressStreet,
    postalCode: '8636',
    addressLocality: 'Wald ZH',
    addressRegion: 'ZH',
    addressCountry: 'CH',
  },
};

/* Full version, homepage and contact page */
export const CLINIC_FULL = {
  '@context': 'https://schema.org',
  ...CLINIC,
  email: SITE.email,
  logo: `${SITE.url}${SITE.logoUrl}`,
  image: `${SITE.url}/og-image.jpg`,
  medicalSpecialty: 'https://schema.org/PrimaryCare',
  hasMap: SITE.googleBusiness,
  sameAs: [SITE.facebook, SITE.instagram],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: WEEK.filter((d) => d.open).map((d) => d.day),
    opens: OPENING[0],
    closes: OPENING[1],
  },
  knowsLanguage: ['de', 'fr', 'ar', 'en', 'es', 'ro'],
  employee: TEAM.map((d) => ({
    '@type': 'Person',
    '@id': doctorId(d.slug),
    name: d.name,
    jobTitle: d.role,
    url: `${SITE.url}/aerzte/${d.slug}`,
  })),
};

/* items: [name, path] from the homepage to the current page */
export const breadcrumb = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${SITE.url}${items.at(-1)[1]}#breadcrumb`,
  itemListElement: [['Startseite', ''], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE.url}${path}`,
  })),
});
