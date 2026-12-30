import { SITE } from '@/data/siteData';
import { pageMeta } from '@/data/pageMeta';
import LegalPage from '@/components/LegalPage';

export const metadata = pageMeta({
  title: `Datenschutz | ${SITE.name}, Wald ZH`,
  description: `Datenschutzerklärung der ${SITE.name} in Wald ZH: Informationen zum Schutz Ihrer persönlichen Daten gemäss dem schweizerischen Datenschutzgesetz (DSG).`,
  path: '/datenschutz',
});

export default function Page() {
  return (
    <LegalPage title="Datenschutzerklärung" intro="Informationen zum Schutz Ihrer Personendaten" path="/datenschutz">
        <h2>1. Allgemein</h2>
        <p>{SITE.name}, {SITE.address}, nimmt den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der schweizerischen Datenschutzgesetzgebung (DSG) sowie dieser Datenschutzerklärung.</p>
        <p>Diese Datenschutzerklärung klärt Sie über die Art, den Umfang und Zweck der Verarbeitung von personenbezogenen Daten innerhalb unserer Website auf.</p>

        <h2>2. Verantwortliche Stelle</h2>
        <p>{SITE.name}<br />
        {SITE.addressStreet}<br />
        {SITE.addressCity}<br />
        Telefon: {SITE.phone}<br />
        E-Mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>

        <h2>3. Erfassung von Daten beim Besuch unserer Website</h2>
        <p>Beim Aufrufen unserer Website werden automatisch Informationen allgemeiner Natur erfasst (Server-Logfiles). Diese Informationen beinhalten:</p>
        <ul>
          <li>Browsertyp und Browserversion</li>
          <li>Verwendetes Betriebssystem</li>
          <li>Referrer URL (die zuvor besuchte Seite)</li>
          <li>Hostname des zugreifenden Rechners (IP-Adresse)</li>
          <li>Uhrzeit der Serveranfrage</li>
        </ul>
        <p>Diese Daten sind technisch erforderlich, um die Website korrekt auszuliefern und die Stabilität und Sicherheit zu gewährleisten. Sie lassen keine direkten Rückschlüsse auf Ihre Person zu.</p>

        <h2>4. Kontaktaufnahme</h2>
        <p>Wenn Sie uns per E-Mail oder Telefon kontaktieren, werden Ihre Angaben zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>

        <h2>5. Online-Terminbuchung</h2>
        <p>Für die Online-Terminbuchung nutzen wir das System von arzt-direkt (Monks Ärzte im Netz GmbH). Wenn Sie einen Termin buchen, werden Sie auf die Plattform von arzt-direkt weitergeleitet. Die dort eingegebenen Daten werden verschlüsselt übertragen und ausschliesslich für die Terminvereinbarung verwendet.</p>

        <h2>6. Google Maps</h2>
        <p>Diese Website nutzt den Kartendienst Google Maps der Google LLC (1600 Amphitheatre Parkway, Mountain View, CA 94043, USA). Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern. Die Nutzung erfolgt im Interesse einer leichten Auffindbarkeit unserer Praxis.</p>

        <h2>7. Google Fonts</h2>
        <p>Diese Website verwendet zur einheitlichen Darstellung von Schriftarten Web Fonts. Diese werden über Next.js lokal eingebunden, sodass beim Seitenaufruf keine Verbindung zu Google-Servern aufgebaut wird.</p>

        <h2>8. SSL-/TLS-Verschlüsselung</h2>
        <p>Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von «http://» auf «https://» wechselt.</p>

        <h2>9. Ihre Rechte</h2>
        <p>Sie haben gemäss dem schweizerischen Datenschutzgesetz das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten sowie ein Recht auf Berichtigung oder Löschung dieser Daten. Bei Fragen hierzu können Sie sich jederzeit an uns wenden.</p>

        <h2>10. Änderungen</h2>
        <p>Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen.</p>
        <p>Stand: Mai 2025</p>
    </LegalPage>
  );
}
