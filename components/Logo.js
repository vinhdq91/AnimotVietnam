import Link from 'next/link';
import { company } from '../lib/content';

// The logo picture (it includes the name), linked to the homepage
export default function Logo({ href }) {
  return (
    <Link href={href} className="logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={company.logo} alt={company.shortName} width="480" height="254" />
    </Link>
  );
}
