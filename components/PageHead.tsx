export default function PageHead({ eyebrow, title, lead, updated }: { eyebrow: string; title: string; lead?: string; updated?: string }) {
  return (
    <div className="page-head rv static">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="q">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {updated && <p className="updated">Last updated {updated}</p>}
    </div>
  );
}
