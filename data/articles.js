/* Articles and news of /ratgeber. The answers are read from the practice's texts (serviceTexts.js,
   homeFaq.js) and never retyped, so an article cannot contradict a service page. Only headings and
   intros are written here, without medical claims. New medical text needs a doctor's approval first.
   Do not write for "ohne Termin", "Notfall" or "Walk-in": the practice works by appointment only.
   Order: the first article is the large one. Add date: 'YYYY-MM-DD' when an article goes online;
   without it no date is shown.
   Import this file in server components only. */
import { SITE } from './siteData';
import { SERVICE_TEXTS } from './serviceTexts';
import { getService } from './services';
import { homeAnswer } from './homeFaq';

const found = (value, where) => {
  if (!value) throw new Error(`Text not found: ${where}`);
  return value;
};
const text = (slug, heading) =>
  found(SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading)?.text, `${slug} / ${heading}`);
const answer = (slug, q) =>
  found(SERVICE_TEXTS[slug].faqs.find((f) => f.q === q)?.a, `${slug} / ${q}`);

export const TOPICS = {
  beschwerden: 'Beschwerden',
  untersuchung: 'Untersuchungen',
  praxis: 'Termin & Praxis',
};

export const ARTICLES = [
  {
    slug: 'muede-eisenmangel-abklaeren',
    serviceSlug: 'mineralmangel',
    img: '/images/services/blutroehrchen-zentrifuge.webp',
    imgAlt: 'Ein Probenröhrchen wird in eine Zentrifuge gestellt',
    topic: 'beschwerden',
    title: 'Ständig müde: Steckt ein Eisenmangel dahinter?',
    metaTitle: 'Ständig müde? Eisenmangel abklären in Wald ZH',
    metaDesc: 'Müde, erschöpft, unkonzentriert: wie ein Eisenmangel im Blut erkannt wird, wann Tabletten genügen und wann eine Infusion hilft. Wald ZH, nur mit Termin.',
    intro: 'Woran Sie einen Mangel erkennen, was im Blut gemessen wird und was danach hilft.',
    sections: [
      { heading: 'Woran merke ich einen Eisenmangel?', text: text('mineralmangel', 'Was ist das?') },
      { heading: 'Wie wird der Mangel abgeklärt und behandelt?', text: text('mineralmangel', 'Ablauf') },
      { heading: 'Brauche ich immer eine Infusion?', text: answer('mineralmangel', 'Brauche ich bei Eisenmangel immer eine Infusion?') },
      { heading: 'Muss ich für die Blutentnahme nüchtern sein?', text: answer('labor', 'Muss ich für jede Blutentnahme nüchtern sein?') },
      { heading: 'Was bezahlt die Krankenkasse?', text: text('mineralmangel', 'Kosten') },
    ],
  },
  {
    slug: 'praxisapotheke-medikamente-direkt-mitnehmen',
    serviceSlug: 'hauseigene-apotheke',
    topic: 'praxis',
    title: 'Praxisapotheke: Medikamente gleich nach dem Termin mitnehmen',
    metaTitle: 'Praxisapotheke in Wald ZH: So funktioniert sie',
    metaDesc: 'Wer in der Praxisapotheke in Wald ZH Medikamente erhält, was sie kosten und was passiert, wenn eines fehlt. Praxis Felsenau, Sprechstunde nur mit Termin.',
    intro: 'Für wen die Praxisapotheke da ist und wie sie sich von der Apotheke im Dorf unterscheidet.',
    sections: [
      { heading: 'Was ist eine Praxisapotheke?', text: text('hauseigene-apotheke', 'Was ist das?') },
      { heading: 'Kann ich dort ohne Konsultation einkaufen?', text: answer('hauseigene-apotheke', 'Kann ich in der Praxisapotheke ohne Konsultation einkaufen?') },
      { heading: 'Wie läuft die Abgabe ab?', text: text('hauseigene-apotheke', 'Ablauf') },
      { heading: 'Was ist mit Dauermedikamenten?', text: text('rezepte-zeugnisse-atteste', 'Ablauf') },
      { heading: 'Was kosten die Medikamente?', text: text('hauseigene-apotheke', 'Kosten') },
    ],
  },
  {
    slug: 'dienstag-wochenende-praxis-geschlossen',
    serviceSlug: 'akutsprechstunde',
    topic: 'praxis',
    title: 'Krank am Dienstag oder am Wochenende: Wer hilft in Wald?',
    metaTitle: 'Praxis geschlossen: Wer hilft in Wald ZH?',
    metaDesc: 'Krank am Dienstag oder Wochenende? Diese Nummern helfen in Wald ZH, und so erhalten Sie danach rasch einen Termin. Unsere Sprechstunde ist nur mit Termin.',
    intro: 'Welche Nummer Sie wählen und wie Sie danach rasch einen Termin erhalten.',
    sections: [
      { heading: 'Wen rufe ich in dringenden Fällen an?', text: text('akutsprechstunde', 'Dringende Fälle'), urgent: true },
      { heading: 'Wann ist die Praxis offen?', text: homeAnswer('Brauche ich für jeden Besuch einen Termin?') },
      { heading: 'Wie erhalte ich rasch einen Termin?', text: answer('akutsprechstunde', 'Kann ich ohne Termin vorbeikommen?') },
      { heading: 'Welche Beschwerden behandeln Sie?', text: text('akutsprechstunde', 'Was ist das?') },
    ],
  },
  {
    slug: 'hat-der-hausarzt-ein-roentgengeraet',
    serviceSlug: 'roentgenuntersuchung',
    topic: 'untersuchung',
    title: 'Hat der Hausarzt ein Röntgengerät?',
    metaTitle: 'Hat der Hausarzt ein Röntgengerät? | Wald ZH',
    metaDesc: 'Sturz, Husten oder Rückenschmerzen: wann es ein Röntgenbild braucht und wie Sie von Wald ZH zum Radiologie-Institut kommen. Sprechstunde nur mit Termin.',
    intro: 'Wann ein Bild nötig ist und wie Sie ohne Umweg dazu kommen.',
    sections: [
      { heading: 'Gibt es in der Praxis ein Röntgengerät?', text: answer('roentgenuntersuchung', 'Macht die Praxis selbst Röntgenbilder?') },
      { heading: 'Wann braucht es ein Röntgenbild?', text: text('roentgenuntersuchung', 'Was ist das?') },
      { heading: 'Wie komme ich zum Radiologie-Institut?', text: text('roentgenuntersuchung', 'Ablauf') },
      { heading: 'Wer erklärt mir den Befund?', text: text('roentgenuntersuchung', 'Danach') },
      { heading: 'Wer bezahlt das Röntgen?', text: text('roentgenuntersuchung', 'Kosten') },
    ],
  },
  {
    slug: 'ohrenspuelung-tut-das-weh',
    serviceSlug: 'ohrenspuelung',
    topic: 'beschwerden',
    title: 'Ohr verstopft: Tut eine Ohrenspülung weh?',
    metaTitle: 'Tut eine Ohrenspülung weh? | Praxis in Wald ZH',
    metaDesc: 'Druck im Ohr und schlechteres Hören: wie die Ohrenspülung in Wald ZH abläuft, ob sie weh tut und wann nicht gespült wird. Behandlung nur mit Termin.',
    intro: 'Woher der Druck kommt, was wir im Ohr machen und wann Spülen keine Lösung ist.',
    sections: [
      { heading: 'Tut die Spülung weh?', text: answer('ohrenspuelung', 'Tut eine Ohrenspülung weh?') },
      { heading: 'Woher kommt das Gefühl, dass das Ohr zu ist?', text: text('ohrenspuelung', 'Was ist das?') },
      { heading: 'Wie läuft die Behandlung ab?', text: text('ohrenspuelung', 'Ablauf') },
      { heading: 'Wann darf nicht gespült werden?', text: text('ohrenspuelung', 'Wann nicht?') },
      { heading: 'Was kostet die Ohrenspülung?', text: text('ohrenspuelung', 'Kosten') },
    ],
  },
  {
    slug: 'lungenfunktionstest-ablauf',
    serviceSlug: 'lungenuntersuchungen',
    topic: 'untersuchung',
    title: 'Lungenfunktionstest: So läuft er ab',
    metaTitle: 'Lungenfunktionstest: Ablauf und Vorbereitung',
    metaDesc: 'Husten oder Atemnot: was der Lungenfunktionstest misst, wie lange er dauert und wie Sie sich vorbereiten. Praxis in Wald ZH, Untersuchung nur mit Termin.',
    intro: 'Was gemessen wird, wie lange es dauert und worauf Sie vorher achten.',
    sections: [
      { heading: 'Was misst der Test?', text: text('lungenuntersuchungen', 'Was ist das?') },
      { heading: 'Wie läuft er ab?', text: text('lungenuntersuchungen', 'Ablauf') },
      { heading: 'Wie bereite ich mich vor?', text: text('lungenuntersuchungen', 'Vorbereitung') },
      { heading: 'Was zeigt zusätzlich ein EKG?', text: text('herzuntersuchung', 'Was ist das?') },
      { heading: 'Wer bezahlt den Test?', text: text('lungenuntersuchungen', 'Kosten') },
    ],
  },
  {
    slug: 'kontrolle-ab-75-fuehrerausweis',
    serviceSlug: 'verkehrsmedizin',
    topic: 'untersuchung',
    title: 'Führerausweis ab 75: Das erwartet Sie bei der Kontrolle',
    metaTitle: 'Führerausweis ab 75: Kontrolle in Wald ZH',
    metaDesc: 'Kontrolle ab 75 Jahren in Wald ZH: was geprüft wird, was Sie mitbringen, wie lange es dauert und wer die Untersuchung bezahlt. Untersuchung nur mit Termin.',
    intro: 'Was geprüft wird, was Sie einpacken und wie lange es dauert.',
    sections: [
      { heading: 'Wie oft muss ich zur Kontrolle?', text: answer('verkehrsmedizin', 'Ab welchem Alter muss ich zur Kontrolluntersuchung?') },
      { heading: 'Was wird untersucht?', text: text('verkehrsmedizin', 'Ablauf') },
      { heading: 'Was bringe ich mit?', text: text('verkehrsmedizin', 'Mitbringen') },
      { heading: 'Wer bezahlt die Untersuchung?', text: text('verkehrsmedizin', 'Kosten') },
    ],
  },
  {
    slug: 'check-up-was-zahlt-die-krankenkasse',
    serviceSlug: 'check-ups',
    topic: 'untersuchung',
    title: 'Check-up beim Hausarzt: Was wird geprüft, was bezahlt die Kasse?',
    metaTitle: 'Check-up beim Hausarzt: Ablauf und Kosten',
    metaDesc: 'Was ein Check-up beim Hausarzt in Wald ZH umfasst, ob Sie nüchtern kommen und was die Grundversicherung bezahlt. Praxis Felsenau, nur mit Termin.',
    intro: 'Was zum Check-up gehört und wie Sie Überraschungen bei der Rechnung vermeiden.',
    sections: [
      { heading: 'Wozu dient ein Check-up?', text: text('check-ups', 'Was ist das?') },
      { heading: 'Was wird untersucht?', text: text('check-ups', 'Ablauf') },
      { heading: 'Muss ich nüchtern kommen?', text: answer('check-ups', 'Muss ich für den Check-up nüchtern sein?') },
      { heading: 'Was bezahlt die Grundversicherung?', text: text('check-ups', 'Kosten') },
    ],
  },
  {
    slug: 'neuer-hausarzt-wald-erster-termin',
    serviceSlug: 'allgemeine-untersuchung',
    img: '/images/praxis/aerztin-im-gespraech-mit-patient.webp',
    imgAlt: 'Ärztliches Gespräch am Tisch mit einem Patienten',
    topic: 'praxis',
    title: 'Neu in Wald? So läuft der erste Hausarzttermin ab',
    metaTitle: 'Neuer Hausarzt in Wald ZH: Der erste Termin',
    metaDesc: 'Hausarzt in Wald ZH gesucht? Was Sie zum ersten Termin mitbringen, wie er abläuft und was mit Ihrem Versicherungsmodell gilt. Sprechstunde nur mit Termin.',
    intro: 'Was Sie einpacken, was wir untersuchen und was Sie vorher mit der Krankenkasse klären.',
    sections: [
      { heading: 'Nehmen Sie neue Patientinnen und Patienten auf?', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?') },
      { heading: 'Was bringe ich mit?', text: homeAnswer('Was muss ich zum ersten Termin mitbringen?') },
      { heading: 'Was passiert bei der ersten Untersuchung?', text: text('allgemeine-untersuchung', 'Ablauf') },
      { heading: 'Was gilt bei meinem Versicherungsmodell?', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?') },
      { heading: 'Welche Sprachen sprechen Sie?', text: homeAnswer('Welche Sprachen sprechen Sie?') },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug) => ARTICLES.filter((a) => a.serviceSlug === serviceSlug);

/* "Aktuelles" on /ratgeber. To add news: put a new entry at the top, with date: 'YYYY-MM-DD'
   when the date is confirmed. Only confirmed facts. */
export const NEWS = [
  { title: 'Neue Patientinnen und Patienten', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, ''), href: SITE.bookingUrl, link: 'Termin online buchen' },
  { title: 'Am Dienstag geschlossen', text: homeAnswer('Brauche ich für jeden Besuch einen Termin?').replace(/^Ja, w/, 'W'), href: '/kontakt', link: 'Öffnungszeiten und Anfahrt' },
  { title: 'Impfungen', text: getService('impfungen-reisemedizin').text, href: '/leistungen/impfungen-reisemedizin', link: 'Zu den Impfungen' },
];
