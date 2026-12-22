import { useEffect, useId, useRef, useState } from 'react';
import { FileText, ShieldCheck, RotateCcw, Paperclip, Check, Eye } from 'lucide-react';
import Button from './Button';
import SampleFilePreview from './SampleFilePreview';
import ReviewSensitiveData from './ReviewSensitiveData';
import useProtectionDemo from '../hooks/useProtectionDemo';
import { allSampleIds, handoffEntities, sampleFileName } from '../data/sampleContent';

export default function SampleFileTrial() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [attached, setAttached] = useState(false);
  const [selected, setSelected] = useState([...allSampleIds]);
  const [restored, setRestored] = useState(false);
  const workspace = useRef(null);
  const result = useRef(null);
  const { phase, protect, reset, running } = useProtectionDemo();
  const previewId = useId();
  const complete = phase === 'protected';
  const protectedView = complete && !restored;
  const mappings = handoffEntities.filter(entity => selected.includes(entity.id));
  const step = restored ? 3 : complete || running ? 2 : attached ? 1 : 0;

  function replyField(id) {
    const entity = handoffEntities.find(item => item.id === id);
    return protectedView && selected.includes(id) ? <mark className="token">{entity.token}</mark> : entity.value;
  }

  useEffect(() => {
    if (!attached) return;
    const target = complete ? result.current : workspace.current;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }, [attached, complete]);

  function resetTrial() {
    reset();
    setPreviewOpen(false);
    setAttached(false);
    setSelected([...allSampleIds]);
    setRestored(false);
  }
  function toggle(id) {
    setSelected(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  }
  function protectSelected() {
    if (!selected.length || running || complete) return;
    setPreviewOpen(true);
    protect();
  }

  return <section className="section container file-trial" id="try-idia" aria-labelledby="trial-title">
    <div className="section-heading"><div><div className="eyebrow">TRY IDIA</div><h2 id="trial-title">See what IDIA protects<br />before your file reaches AI.</h2></div><p>Review a sample migration report, replace private details with placeholders, then restore them on your device.</p></div>
    <ol className="trial-steps" aria-label="Trial workflow">
      {['Preview', 'Attach & review', 'Protect', 'Restore'].map((label, index) => {
        return <li key={label} className={index <= step ? 'is-current' : ''} aria-current={index === step ? 'step' : undefined}>0{index + 1} <span>{label}</span></li>;
      })}
    </ol>
    <div className="trial-grid">
      <div className="trial-source">
        <div className="trial-source-heading trial-panel-heading"><span className="mini-logo"><FileText size={18} /></span><div><h3>Sample file</h3><p>{restored ? '04 / Restored copy' : complete ? '03 / Protected copy' : '01 / Preview & attach'}</p></div><span className="trial-panel-meta">Local sample</span></div>
        <div className="trial-source-body">
        {!complete && <div className="trial-source-actions"><Button variant="secondary" disabled={running} aria-expanded={previewOpen} aria-controls={previewId} onClick={() => setPreviewOpen(!previewOpen)}><Eye size={16} />{previewOpen ? 'Hide Sample File' : 'Preview Sample File'}</Button><Button onClick={() => setAttached(true)} disabled={!previewOpen || attached}><Paperclip size={16} />{attached ? 'Added to Chat' : 'Add to Chat'}</Button></div>}
        {previewOpen ? <SampleFilePreview id={previewId} protectedIds={protectedView ? selected : []} /> : <div className="sample-preview-placeholder" id={previewId}><FileText size={38} /><p>Migration handoff · 3 source files<br />22,966 records · 18 exceptions</p><span>Open the sample to begin.</span></div>}
        </div>
      </div>
      <div ref={workspace} tabIndex={-1} className={`trial-chat phase-${phase}`} aria-label="Sample file AI chat">
        <div className="trial-chat-heading trial-panel-heading"><span className="mini-logo"><ShieldCheck size={18} /></span><div><h3>Your AI workspace</h3><p>02 / Review · 03 / Protect · 04 / Restore</p></div><span className="trial-panel-meta">Demo</span></div>
        <div className="trial-chat-body">
          <div className="trial-composer" role="group" aria-label="Sample chat composer">
            <p>Summarize this client handoff and identify the key action items.</p>
            {attached ? <div className="trial-attachment"><FileText size={19} /><span><strong>{sampleFileName}</strong><small>{restored ? 'Local copy restored' : complete ? 'Protected context ready' : 'Attached locally · Awaiting review'}</small></span>{complete && <Check size={16} />}</div> : <p className="trial-empty"><Paperclip size={15} />Add the sample file to review its private details.</p>}
          </div>
          {!attached && <div className="trial-empty-review"><ShieldCheck size={30} /><p>Your review happens here,<br />before anything is shared.</p></div>}
          {attached && !complete && <>
            <ReviewSensitiveData selected={selected} onToggle={toggle} disabled={running} />
            <div className="trial-protect-area">
              <Button onClick={protectSelected} disabled={running || !selected.length}><ShieldCheck size={17} />{running ? 'Protecting…' : 'Protect Selected'}</Button>
              <span>{selected.length} of {allSampleIds.length} selected</span>
              {phase === 'scanning' && <div className="scan-line" aria-hidden="true" />}
            </div>
            {!selected.length && <p className="trial-inline-note">Select at least one item to protect.</p>}
          </>}
          {complete && <div className="trial-complete" ref={result} tabIndex={-1}>
            <h3>{restored ? 'Restored on this device' : 'Simulated AI reply'}</h3>
            <p className="trial-reply">Hold the import for {replyField('company')}. Resolve 12 duplicate IDs and 6 unassigned tickets by 15 Oct. Send the revised counts to {replyField('name')} at {replyField('email')} for approval.</p>
            <p>{restored ? 'The original values are back in your local copy and reply.' : 'Use the local mapping below to restore the file and reply.'}</p>
            <Button onClick={() => setRestored(value => !value)}><RotateCcw size={16} />{restored ? 'Show Protected Version' : 'Restore Locally'}</Button>
            <dl className="trial-map">{mappings.map(({ id, field, value, token }) => <div key={id}>
              <dt>{restored ? token : field}</dt><dd>{restored ? value : <mark className="token">{token}</mark>}</dd>
            </div>)}</dl>
          </div>}
          <div className="trial-status" role="status">{complete ? `${selected.length} ${restored ? 'restored locally' : 'protected'} · ${allSampleIds.length - selected.length} unchanged. Nothing sent to AI.` : running ? 'Protecting selected details locally…' : attached ? 'Choose which details to replace with placeholders.' : 'Preview the sample, then add it to this chat.'}</div>
        </div>
      </div>
    </div>
    <div className="trial-footer"><p>Frontend simulation with fictional data. No files are uploaded, and no AI request is sent.</p><button className="reset-button" onClick={resetTrial}><RotateCcw size={15} />Reset / Try Again</button></div>
  </section>;
}
