/* Doctors of the Praxen Jerumed who do NOT consult at this address. Shown with their own locations,
   so nobody books here for a doctor who is elsewhere. Not part of TEAM: no profile page and no
   JSON-LD "employee" here. Locations and profiles: https://praxen-jerumed.ch/de/team (30 December 2026).
   A doctor who starts here moves to TEAM (data/team.js). */
const PROFILE = 'https://praxen-jerumed.ch/de/team';

export const GROUP_TEAM = [
  {
    name: 'PD Dr. med. Mohammad Kassar',
    role: 'Facharzt für Kardiologie, Privatdozent',
    languages: 'Deutsch, Arabisch, Englisch',
    places: 'Zürich-Altstetten, Winterthur',
    photo: '/images/team/mohammad-kassar.webp',
    url: `${PROFILE}/dr-kassar`,
  },
  {
    name: 'Dr. med. Jamil Alsaaydeh',
    role: 'Facharzt für Urologie',
    languages: 'Deutsch, Englisch, Russisch, Arabisch',
    places: 'Zürich-Altstetten, Winterthur',
    photo: '/images/team/jamil-alsaaydeh.webp',
    url: `${PROFILE}/dr-jamil-alsaaydeh`,
  },
  {
    name: 'Dr. med. Amin Zahran',
    role: 'Facharzt für Allgemeine Innere Medizin',
    languages: 'Deutsch, Arabisch',
    places: 'Zürich-Altstetten, Zürich-Seefeld',
    photo: '/images/team/amin-zahran.webp',
    url: `${PROFILE}/dr-amin-zahran`,
  },
  {
    name: 'Dr. med. (CY) Christos Sergios Bachtsetzis',
    role: 'Arzt – Prävention & Longevity-Medizin',
    languages: 'Deutsch, Englisch, Griechisch',
    places: 'Zürich-Altstetten, Zürich-Seefeld',
    photo: '/images/team/christos-bachtsetzis.webp',
    url: `${PROFILE}/dr-chris-bachtsetzis`,
  },
];
