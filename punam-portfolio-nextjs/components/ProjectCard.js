import Link from 'next/link';

export default function ProjectCard({ p, featured }) {
  const cls = 'card' + (featured ? ' big' : '');
  // The featured card also shows role details and key contributions when the project has them.
  const rich = featured && p.meta && p.contributions;
  const inner = (
    <>
      <div className="cover"><b>{(featured && p.coverTitle) || p.title}</b>{p.chips && <ul className="chips">{p.chips.slice(0, 6).map((c) => <li key={c}>{c}</li>)}</ul>}</div>
      <div className="cbody">
        <span className="tag">{p.tag}</span>
        <h3>{p.title}</h3>
        <p>{p.card}</p>
        {featured && p.detail && <p>{p.detail}</p>}
        {rich && (
          <>
            <dl className="facts">{p.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p className="kh">Key design contributions</p>
            <ul className="contrib">{p.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
          </>
        )}
        {p.highlights && <ul className="hl" aria-label="Project focus">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>}
        <span className="more">{p.cta || 'Read case study'}{p.url ? ' ↗' : ''}</span>
      </div>
    </>
  );
  // Cards with an external URL open that site in a new tab; others open the internal case study.
  return p.url ? (
    <a className={cls} href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link className={cls} href={`/projects/${p.slug}`}>{inner}</Link>
  );
}
