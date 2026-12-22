import { ArrowUpRight, Clock3 } from 'lucide-react';
import { productConfig } from '../config';

export default function PricingCard({ name, features }) {
  const subject = encodeURIComponent(`Question about ${name}`);
  return <article className="pricing-card">
    <div className="plan-heading">
      <h2>{name}</h2>
      <span className="plan-status"><Clock3 size={15} aria-hidden="true" />Planned</span>
    </div>
    <ul>{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    <div className="plan-contact">
      <span>Pricing not yet announced</span>
      <a href={`mailto:${productConfig.contactEmail}?subject=${subject}`}>
        Ask about {name}<ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  </article>;
}
