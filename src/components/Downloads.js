import Link from '@docusaurus/Link';
import families from './releases';

// `device` is kept by the page, so every group of buttons shows the same choice.
export default function Downloads({device, onDevice}) {
  const family = families.length === 1 ? families[0] : families.find((f) => f.id === device);
  return (
    <div className="downloads">
      {families.length > 1 && (
        <select className="device" aria-label="Your device" value={device} onChange={(e) => onDevice(e.target.value)}>
          <option value="">Choose your device</option>
          {families.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
        </select>
      )}
      {family && (
        <>
          <div className="actions">
            {family.builds.map((b, i) => (
              <Link key={b.label} className={i ? 'btn' : 'btn main'} href={b.href}>
                <b>{b.label}</b><small>{b.detail}</small>
              </Link>
            ))}
          </div>
          <p className="for">For <Link to={family.guide}>{family.name}</Link></p>
        </>
      )}
    </div>
  );
}
