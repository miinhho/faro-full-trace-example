import { Activity } from 'lucide-react';
import type { CheckoutStatus } from '../model/types';

interface PageHeadingProps {
  status: CheckoutStatus;
}

export function PageHeading({ status }: PageHeadingProps) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">Grafana Faro demo</p>
        <h1>Checkout</h1>
      </div>
      <div className={`status-pill ${status}`}>
        <Activity size={16} />
        <span>{status}</span>
      </div>
    </div>
  );
}
