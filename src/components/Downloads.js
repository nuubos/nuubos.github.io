import Link from '@docusaurus/Link';
import releases from './releases';

export default function Downloads() {
  return (
    <div className="actions">
      {[releases.stable, releases.nightly].map((r, i) => (
        <Link key={r.label} className={i ? 'btn' : 'btn main'} href={r.href}>
          <b>{r.label}</b><small>{r.detail}</small>
        </Link>
      ))}
    </div>
  );
}
