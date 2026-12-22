import { Chrome, ChevronDown, Command, Download, Monitor, Play, ShieldCheck } from 'lucide-react';
import Button from '../components/Button';
import PricingCard from '../components/PricingCard';
import { productConfig } from '../config';

const releases = [
  {
    name: 'IORA for macOS',
    version: productConfig.macVersion,
    preview: true,
    Icon: Command,
    description: 'Scan files locally, set custom tags and check prompts in connected AI apps. Requires Apple silicon and macOS 14 or later.',
  },
  {
    name: 'IDIA for Windows',
    version: productConfig.windowsVersion,
    Icon: Monitor,
    description: 'Review sensitive information on your desktop before sharing it with AI.',
  },
  {
    name: 'IDIA for Chrome',
    version: productConfig.extensionVersion,
    Icon: Chrome,
    description: 'Replace selected details with tokens on supported AI sites, then decode those tokens locally in replies.',
  },
];

const questions = [
  ['Is IORA the same as IDIA?', 'IDIA for Mac is now called IORA. The Windows app and Chrome Web Store extension still use the IDIA name. Features differ by platform.'],
  ['What does IORA check in AI apps?', 'IORA checks for common identifiers such as phone numbers and email addresses, plus any custom tags you enable. Once connected, Codex and Claude Code can check prompts and supported tool inputs. Coverage depends on the app and its setup.'],
  ['Which files can I scan on my Mac?', 'IORA scans text and data files (TXT, MD, LOG, CSV, TSV and JSON), Word and Excel files (DOCX and XLSX), PDFs and images (PNG, JPEG, HEIC, TIFF and WebP). Local text recognition (OCR) can miss details, so review the output before sharing.'],
  ['How does restoring a Mac file differ from decoding a Chrome reply?', 'The Chrome extension uses local token mappings to decode replies. For a Mac file, enable recovery when saving a supported copy, then open it in Restore on the same Mac. The copy contains the encrypted original. Placeholders alone cannot restore a file.'],
  ['Can I buy Pro or Enterprise now?', 'Not yet. Neither plan is available for purchase. We haven’t announced prices or release dates.'],
];

export default function Pricing() {
  return <div className="page-enter pricing-page">
    <section className="container page-intro">
      <div className="eyebrow">PLANS &amp; PRICING</div>
      <h1>Start with free protection.</h1>
      <p>Review sensitive details before you share text or files with AI.</p>
    </section>

    <section className="container free-plan" aria-labelledby="free-title">
      <div className="free-summary">
        <div className="plan-heading">
          <h2 id="free-title">Free</h2>
          <span className="plan-status"><ShieldCheck size={16} aria-hidden="true" />Available now</span>
        </div>
        <p className="plan-price"><span>$</span>0</p>
        <p>No credit card or subscription required.</p>
        <Button to="/download"><Download size={17} aria-hidden="true" />Download for free</Button>
        <Button to="/#try-idia" variant="secondary"><Play size={15} aria-hidden="true" />Try the demo</Button>
      </div>
      <ul className="plan-releases" aria-label="Current free releases">
        {releases.map(({ name, version, preview, Icon, description }) => (
          <li key={name}>
            <span className="release-icon"><Icon size={22} aria-hidden="true" /></span>
            <div>
              <h3>{name} <span>v{version}{preview && ' preview'}</span></h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="container pricing-grid" aria-label="Future plans">
      <PricingCard name="Pro" features={['Additional detection rules', 'More file formats', 'Higher processing limits']} />
      <PricingCard name="Enterprise" features={['Team deployment', 'Organization-wide policies', 'Admin controls and dedicated support']} />
    </section>

    <section className="container pricing-faq" aria-labelledby="pricing-faq-title">
      <h2 id="pricing-faq-title">Common questions</h2>
      <div>
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  </div>;
}
