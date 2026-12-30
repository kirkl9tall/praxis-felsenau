/* Doctors: name, title, languages and bio exactly as in the practice's text.
   Do not add other titles, other practices or years of experience.
   Import this file in server components only. */
import { SERVICE_TEXTS } from './serviceTexts';
import { homeAnswer } from './homeFaq';

export const TEAM = [
  {
    "slug": "dipl-arzt-awad-abuawad",
    "name": "Dipl. Arzt Awad Abuawad",
    "role": "Praktischer Arzt",
    "photo": "/images/team/awad-abuawad.webp",
    "languages": "Deutsch, Arabisch",
    "bio": "Awad Abuawad ist Praktischer Arzt mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Dr. med. (RO) Saskia Rodriguez die Praxen Jerumed. Sein Staatsexamen hat er 2014 in Deutschland abgelegt; es ist seit 2016 in der Schweiz anerkannt. Er besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Als Hausarzt ist er erste Anlaufstelle bei akuten und chronischen Beschwerden, in der Vorsorge und bei der Koordination mit Fachärztinnen und Fachärzten. Sprachen: Deutsch, Arabisch.",
    "title": "Dipl. Arzt Awad Abuawad | Hausarzt Wald ZH",
    "metaDesc": "Dipl. Arzt Awad Abuawad, Praktischer Arzt und Hausarzt in der Praxis Felsenau in Wald ZH. Sprachen: Deutsch, Arabisch. Online buchen, nur mit Termin."
  },
  {
    "slug": "dr-saskia-rodriguez",
    "name": "Dr. med. (RO) Saskia Rodriguez",
    "role": "Praktische Ärztin",
    "photo": "/images/team/saskia-rodriguez.webp",
    "languages": "Deutsch, Spanisch, Englisch, Französisch, Rumänisch",
    "bio": "Dr. med. (RO) Saskia Rodriguez ist Praktische Ärztin mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Awad Abuawad die Praxen Jerumed. Ihr Staatsexamen hat sie 2015 in Rumänien abgelegt; es ist seit 2017 in der Schweiz anerkannt. Sie besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Sie betreut Patientinnen und Patienten jeden Alters – bei akuten Beschwerden, chronischen Krankheiten und in der Vorsorge. Sprachen: Deutsch, Spanisch, Englisch, Französisch, Rumänisch.",
    "title": "Dr. med. (RO) Saskia Rodriguez | Hausärztin Wald ZH",
    "metaDesc": "Dr. med. (RO) Saskia Rodriguez, Praktische Ärztin in der Praxis Felsenau in Wald ZH. Sprachen: Deutsch, Spanisch, Englisch und mehr. Nur mit Termin."
  }
];

/* Two names of the old site. Their full name, title and presence in Wald are not confirmed.
   Until the practice answers: no title, no career, no languages, no Physician schema.
   Move an entry to TEAM as soon as it is confirmed. */
export const TEAM_UNCONFIRMED = [
  { slug: 'dr-fedi-farah', name: 'Fedi Farah', initials: 'FF', title: 'Fedi Farah | Praxis Felsenau, Wald ZH' },
  { slug: 'dr-mariem', name: 'Mariem', initials: 'M', title: 'Mariem | Praxis Felsenau, Wald ZH' },
];

/* Below the bio: what a patient wants to know before the first visit */
const text = (slug, heading) => {
  const found = SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading)?.text;
  if (!found) throw new Error(`Text not found: ${slug} / ${heading}`);
  return found;
};
const home = (q) => ({ q, a: homeAnswer(q) });

export const DOCTOR_MORE = {
  'dipl-arzt-awad-abuawad': {
    serviceSlugs: ['allgemeine-untersuchung', 'akutsprechstunde', 'chronische-krankheiten', 'labor', 'ueberweisung-koordination'],
    sections: [
      { heading: 'Der erste Termin', text: text('allgemeine-untersuchung', 'Ablauf') },
      { heading: 'Plötzlich krank', text: text('akutsprechstunde', 'Ablauf') },
      { heading: 'Überweisung an Fachärztinnen und Fachärzte', text: text('ueberweisung-koordination', 'Hausarztmodell') },
    ],
    faqs: [home('Nehmen Sie neue Patientinnen und Patienten auf?'), home('Was muss ich zum ersten Termin mitbringen?'), home('Was kostet eine Konsultation?')],
  },
  'dr-saskia-rodriguez': {
    serviceSlugs: ['allgemeine-untersuchung', 'akutsprechstunde', 'chronische-krankheiten', 'check-ups', 'impfungen-reisemedizin'],
    sections: [
      { heading: 'Betreuung bei chronischen Krankheiten', text: text('chronische-krankheiten', 'Ablauf') },
      { heading: 'Vorsorge und Check-up', text: text('check-ups', 'Ablauf') },
      { heading: 'Impfungen', text: text('impfungen-reisemedizin', 'Unser Angebot') },
    ],
    faqs: [home('Welche Sprachen sprechen Sie?'), home('Brauche ich für jeden Besuch einen Termin?'), home('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?')],
  },
};
