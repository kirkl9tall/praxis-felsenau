'use client';
import { useState } from 'react';
import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';
import FadeIn from '@/components/FadeIn';

const FAQS = [
  {
    q: "Nimmt die Hausarztpraxis Felsenau neue Patientinnen und Patienten auf?",
    a: "Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten aller Altersgruppen für die hausärztliche Grundversorgung auf. Wir arbeiten mit allen Schweizer Krankenkassen (Grundversicherung KVG, Hausarzt- und HMO-Modelle) zusammen. Termine können bequem online gebucht oder telefonisch unter 055 246 18 55 vereinbart werden."
  },
  {
    q: "Bieten Sie kurzfristige Akuttermine bei plötzlichen Beschwerden an?",
    a: "Bei akuten Beschwerden, fieberhaften Infekten oder Schmerzen vergeben wir während unserer Öffnungszeiten gerne zeitnahe Termine am selben Tag. Bitte melden Sie sich vorab kurz telefonisch unter 055 246 18 55 an oder nutzen Sie unsere Online-Terminbuchung, damit wir Sie optimal einplanen können."
  },
  {
    q: "Welche diagnostischen Abklärungen stehen direkt in der Praxis Felsenau zur Verfügung?",
    a: "In unserer Praxis an der Rosenthalstrasse 7a bieten wir moderne In-House-Diagnostik: Unser praxiseigenes Labor liefert wichtige Entzündungs- und Blutwerte (wie CRP, Blutbild, Blutzucker) sowie Urinanalysen meist innerhalb von 10 bis 15 Minuten. Zudem führen wir Ruhe- und Langzeit-EKG sowie Lungenfunktionsprüfungen (Spirometrie) direkt vor Ort durch."
  },
  {
    q: "Wo befindet sich die Hausarztpraxis Felsenau und wie ist die Erreichbarkeit?",
    a: "Die Praxis befindet sich an der Rosenthalstrasse 7a in 8636 Wald ZH, nur wenige Gehminuten vom Bahnhof Wald entfernt. Wir sind verkehrsgünstig erreichbar aus Wald, Laupen, Rüti ZH, Hinwil, Eschenbach und dem gesamten Zürcher Oberland. Kostenlose Parkplätze stehen direkt vor dem Praxisgebäude zur Verfügung."
  }
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="faq" className="faqSection">
      <div className="faqInner">
        <div className="sectionTitle">
          <p className="sectionSub">Häufige Fragen</p>
          <h2 className="sectionH2">Häufig gestellte Fragen (FAQ) – Hausarzt &amp; Arztpraxis Wald ZH</h2>
          <div className="sectionLine" />
        </div>
        <div className="faqList">
          {FAQS.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className={`faqItem ${openFaq === i ? 'faqItemOpen' : ''}`}>
                <button
                  type="button"
                  className="faqQuestionBtn"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className={`faqChevron ${openFaq === i ? 'faqChevronOpen' : ''}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="faqAnswer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <p style={{ color: 'var(--text-light)', marginBottom: 16, fontSize: 15 }}>
            Haben Sie weitere Fragen oder benötigen Sie sofort einen Arzttermin?
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ padding: '12px 28px', fontSize: 14 }}>
              <CalendarIcon /> Online Termin vereinbaren
            </a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline" style={{ padding: '12px 28px', fontSize: 14 }}>
              <PhoneIcon /> Anrufen: {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
