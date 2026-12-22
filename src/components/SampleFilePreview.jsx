import { FileText } from 'lucide-react';
import { handoffEntities, sampleFileName, datasets } from '../data/sampleContent';

export default function SampleFilePreview({ protectedIds = [], title = 'Sample document preview', id }) {
  return <article className="sample-document" aria-label={title} id={id}>
    <div className="sample-document-file"><FileText size={17} /><span>{sampleFileName}</span><span>Sample</span></div>
    <div className="sample-document-page">
      <div className="document-letterhead"><span>DATA OPERATIONS / INTERNAL</span><span>REV 03</span></div>
      <h3>Customer migration handoff</h3>
      <p className="fictional-note">12 Oct 2026 · Pilot batch 04 · Fictional data</p>
      <dl className="document-details">
        {handoffEntities.map(entity => <div key={entity.id} data-field={entity.id}><dt>{entity.field}</dt><dd>{protectedIds.includes(entity.id) ? <mark className="token">{entity.token}</mark> : entity.value}</dd></div>)}
      </dl>
      <table className="document-files">
        <caption>Import manifest · 22,966 records</caption>
        <thead><tr><th>Source file</th><th>Rows</th><th>Validation</th></tr></thead>
        <tbody>{datasets.map(([file, rows, status]) => <tr key={file}><td>{file}</td><td>{rows}</td><td>{status}</td></tr>)}</tbody>
      </table>
      <p className="handoff-note"><strong>Release hold · 18 exceptions</strong><br />Data Ops must merge duplicate accounts and assign missing ticket owners by 15 Oct. Send the revised counts to the client for approval before the 16 Oct import.</p>
    </div>
  </article>;
}
