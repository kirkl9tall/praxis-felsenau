/** Old addresses and their new one. Each goes there in a single step, with or without a slash at the
    end (middleware.js lets the slash through to these rules). ":rest*" also covers everything below. */
const MOVED = [
  // The former WordPress site
  ['/ihr-aerztehaus/team', '/team'],
  ['/:slug(ihr-aerztehaus|startseite|die-familienpraxis-in-ihrer-naehe|hausarzt-wald|about|uber-uns)', '/'],
  ['/ihr-aerztehaus/ueber-uns', '/'],
  ['/:slug(home|810|news|galerie|Galerienartikel-Typ|gallery-item|grippesaison-gesundheitstipps-fur-den-winter)/:rest*', '/'],
  ['/:slug(unsere-leistung|abteilungen|hausarztpraxis-felsenau-leistungen|1-column-services)', '/leistungen'],
  ['/leistungen-alt/:rest*', '/leistungen'],
  ['/notfall', '/leistungen/akutsprechstunde'],
  ['/datenschutzerklaerung', '/datenschutz'],
  ['/:slug(contact|freie-stellen|termin|make-an-appointment)', '/kontakt'],
  ['/:slug(faq|faqs)', '/#faq'],

  // Services: one page for each subject. /service/... is the address of the former site
  ['/:base(leistungen|service)/notfallpraxis-walk-in', '/leistungen/akutsprechstunde'],
  ['/:base(leistungen|service)/vorsorge-checkup', '/leistungen/check-ups'],
  ['/:base(leistungen|service)/eiseninfusion-labor', '/leistungen/mineralmangel'],
  ['/:base(leistungen|service)/leistungen-therapien', '/leistungen/therapien'],
  ['/:base(leistungen|service)/:slug(verkehrsmedizin|fahreignungsabklaerung)', '/verkehrsmedizin'],
  ['/:slug(verkehrsmed|verkeh)', '/verkehrsmedizin'],
  ['/:base(felsenau|wald)/verkehrsmedizin', '/verkehrsmedizin'],
  ['/service/:slug', '/leistungen/:slug'],
  ['/service', '/leistungen'],

  // Doctors
  ['/:base(team|doctor|aerzte)/:slug(saskia-rodriguez)', '/aerzte/dr-saskia-rodriguez'],
  ['/:base(team|doctor|aerzte)/:slug(awad-abuawad|dr-awad-abuawad)', '/aerzte/dipl-arzt-awad-abuawad'],
  // Fedi Farah no longer works here
  ['/:base(team|doctor|aerzte)/:slug(fedi-farah|dr-fedi-farah)', '/team'],
  ['/:base(team|doctor|aerzte)/:slug(mariem)', '/aerzte/dr-mariem'],
  ['/:base(team|doctor)/:slug(dr-saskia-rodriguez|dipl-arzt-awad-abuawad|dr-mariem)', '/aerzte/:slug'],
  ['/team/:rest+', '/team'],
  ['/:base(doctor|hausaerzte-wald)/:rest*', '/team'],
  ['/aerzte', '/team'],
];

/* Photos that got a new name */
const MOVED_IMAGES = [
  ['/:name(logo.png|images/logo.png|images/_logo.png|images/_logo.webp|images/felsenau-logo.webp)', '/images/logo.webp'],
  ['/images/og-image.webp', '/og-image.jpg'],
  ['/images/praxis/Warte-Raum.webp', '/images/praxis/wartezimmer-praxis-felsenau.webp'],
  ['/images/team/Dr.%20Awad.:ext(jpg|webp)', '/images/team/awad-abuawad.webp'],
  ['/images/team/Dr.%20Saskia.:ext(jpg|webp)', '/images/team/saskia-rodriguez.webp'],
];
const RULES = [...MOVED, ...MOVED_IMAGES];

/* Not permanent: the practice has not decided yet whether these examinations are done in Wald.
   After a "no", move this line to MOVED. After a "yes", the page can come back at its address. */
const FOR_NOW = [['/:base(leistungen|service)/weitere-untersuchungen', '/leistungen/herzuntersuchung']];

const HOST = 'https://praxis-felsenau.ch';
const OTHER_HOSTS = ['www.praxis-felsenau.ch', 'ipv4.praxis-felsenau.ch'].map((value) => [{ type: 'host', value }]);

/* Only what the site needs. The map comes from Google, after a click */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data:",
  "connect-src 'self'",
  'frame-src https://maps.google.com https://www.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  /* middleware.js removes the slash, so an old address with a slash also needs one step only */
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: { deviceSizes: [320, 420, 640, 768, 1024, 1200], imageSizes: [96, 128, 256, 384] },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      ...OTHER_HOSTS.flatMap((has) => [
        ...FOR_NOW.map(([source, to]) => ({ source, has, destination: `${HOST}${to}`, permanent: false })),
        ...RULES.map(([source, to]) => ({ source, has, destination: `${HOST}${to}`, permanent: true })),
        { source: '/:path*', has, destination: `${HOST}/:path*`, permanent: true },
      ]),
      ...FOR_NOW.map(([source, destination]) => ({ source, destination, permanent: false })),
      ...RULES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

module.exports = nextConfig;
