import Image from 'next/image';
import Link from 'next/link';

export default function DoctorLinks({ doctors }) {
  return (
    <ul className="doctorLinks" role="list">
      {doctors.map((d) => (
        <li key={d.slug}>
          <div className="leaf leafUp"><Image src={d.photo} alt="" width={180} height={180} loading="lazy" sizes="180px" /></div>
          <p><Link href={`/aerzte/${d.slug}`}>{d.name}</Link><span>{d.role}</span><span>{d.languages}</span></p>
        </li>
      ))}
    </ul>
  );
}
