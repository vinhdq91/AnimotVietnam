import Link from 'next/link';
import { company } from '../lib/content';

// The logo picture (it includes the name), linked to the homepage.
// `current`: we are on the homepage, so the logo gets the yellow line of the menu tabs.
export default function Logo({ href, current = false }) {
  return (
    <Link href={href} className={`logo ${current ? 'is-active' : ''}`} aria-current={current ? 'page' : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={company.logo} alt={company.shortName} width="480" height="254" />
    </Link>
  );
}
