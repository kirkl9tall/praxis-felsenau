import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { pageMeta } from '@/data/pageMeta';
import LegalPage from '@/components/LegalPage';

export const metadata = pageMeta({
  title: `Cookie-Richtlinie | ${SITE.name}, Wald ZH`,
  description: `Cookie-Richtlinie der ${SITE.name} in Wald ZH: Informationen zur Verwendung von Cookies auf unserer Website und zu den Einstellungen in Ihrem Browser.`,
  path: '/cookies',
});

export default function Page() {
  return (
    <LegalPage title="Cookie-Richtlinie" intro="Informationen zur Verwendung von Cookies" path="/cookies">
        <h2>1. Was sind Cookies?</h2>
        <p>Cookies sind kleine Textdateien, die beim Besuch einer Website auf Ihrem Computer oder Mobilgerät gespeichert werden. Sie ermöglichen es der Website, sich an Ihre Aktionen und Einstellungen über einen bestimmten Zeitraum hinweg zu erinnern, sodass Sie diese nicht bei jedem erneuten Besuch neu eingeben müssen.</p>

        <h2>2. Welche Cookies verwenden wir?</h2>

        <h3>2.1 Technisch notwendige Cookies</h3>
        <p>Diese Cookies sind für den Betrieb der Website unerlässlich. Ohne diese Cookies können grundlegende Funktionen nicht gewährleistet werden.</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Technisch notwendige Cookies">
          <table className="cookieTable">
            <thead>
              <tr><th>Cookie</th><th>Zweck</th><th>Dauer</th></tr>
            </thead>
            <tbody>
              <tr><td>Session-Cookie</td><td>Verwaltung der Benutzersitzung</td><td>Sitzung</td></tr>
            </tbody>
          </table>
        </div>

        <h3>2.2 Funktionale Cookies</h3>
        <p>Diese Cookies ermöglichen erweiterte Funktionen und Personalisierung, wie z.B. die Speicherung Ihrer Spracheinstellungen.</p>

        <h3>2.3 Drittanbieter-Cookies</h3>
        <p>Auf unserer Website werden folgende Dienste von Drittanbietern eingesetzt, die möglicherweise Cookies setzen:</p>
        <div className="tableWrapper" tabIndex={0} role="region" aria-label="Tabelle: Dienste von Drittanbietern">
          <table className="cookieTable">
            <thead>
              <tr><th>Dienst</th><th>Anbieter</th><th>Zweck</th></tr>
            </thead>
            <tbody>
              <tr><td>Google Maps</td><td>Google LLC</td><td>Karteneinbindung zur Standortanzeige</td></tr>
              <tr><td>Google Fonts</td><td>Google LLC</td><td>Bereitstellung von Schriftarten</td></tr>
              <tr><td>arzt-direkt</td><td>Monks Ärzte im Netz GmbH</td><td>Online-Terminbuchung</td></tr>
            </tbody>
          </table>
        </div>

        <h2>3. Wie können Sie Cookies verwalten?</h2>
        <p>Sie können Ihren Browser so einstellen, dass Cookies blockiert oder gelöscht werden. Die meisten Browser akzeptieren Cookies automatisch, bieten aber die Möglichkeit, diese Einstellung zu ändern.</p>
        <ul>
          <li><strong>Chrome:</strong> Einstellungen → Datenschutz und Sicherheit → Cookies</li>
          <li><strong>Firefox:</strong> Einstellungen → Datenschutz &amp; Sicherheit → Cookies</li>
          <li><strong>Safari:</strong> Einstellungen → Datenschutz → Cookies</li>
          <li><strong>Edge:</strong> Einstellungen → Datenschutz → Cookies</li>
        </ul>
        <p>Bitte beachten Sie, dass bei Deaktivierung von Cookies die Funktionalität unserer Website eingeschränkt sein kann.</p>

        <h2>4. Einwilligung</h2>
        <p>Beim ersten Besuch unserer Website werden Sie über die Verwendung von Cookies informiert und um Ihre Einwilligung gebeten. Technisch notwendige Cookies werden ohne Einwilligung gesetzt, da sie für den Betrieb der Website erforderlich sind.</p>

        <h2>5. Weitere Informationen</h2>
        <p>Weitere Informationen zum Datenschutz finden Sie in unserer <Link href="/datenschutz">Datenschutzerklärung</Link>.</p>
        <p>Bei Fragen zur Verwendung von Cookies kontaktieren Sie uns unter:<br />
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <p>Stand: Mai 2025</p>
    </LegalPage>
  );
}
