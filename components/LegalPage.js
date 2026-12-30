import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import { breadcrumb } from '@/data/clinicSchema';

export default function LegalPage({ title, intro, path, children }) {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={breadcrumb([title, path])} />
      <PageHead back={['Startseite', '/']} title={title} text={intro} />
      <div className="wrap legal">{children}</div>
    </main>
  );
}
