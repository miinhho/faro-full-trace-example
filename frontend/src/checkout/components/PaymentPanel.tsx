import { CreditCard, RefreshCcw, Send } from 'lucide-react';
import { FaroUserAction } from 'faro-react-signals';
import type { BackendTarget, CheckoutStatus } from '../model/types';

interface PaymentPanelProps {
  backendTarget: BackendTarget;
  cartId: string;
  forceFailure: boolean;
  forceLatency: boolean;
  onBackendTargetChange: (target: BackendTarget) => void;
  onForceFailureChange: (enabled: boolean) => void;
  onForceLatencyChange: (enabled: boolean) => void;
  onReset: () => void;
  onSubmit: () => void;
  status: CheckoutStatus;
}

export function PaymentPanel({
  backendTarget,
  cartId,
  forceFailure,
  forceLatency,
  onBackendTargetChange,
  onForceFailureChange,
  onForceLatencyChange,
  onReset,
  onSubmit,
  status,
}: PaymentPanelProps) {
  return (
    <div className="payment-panel">
      <div className="panel-heading">
        <CreditCard size={20} />
        <h2>Backend target</h2>
      </div>

      <div className="backend-options" role="radiogroup" aria-label="Backend target">
        <label className={backendTarget === 'nestjs' ? 'backend-option selected' : 'backend-option'}>
          <input
            type="radio"
            name="backend-target"
            value="nestjs"
            checked={backendTarget === 'nestjs'}
            onChange={() => onBackendTargetChange('nestjs')}
          />
          <span>NestJS</span>
        </label>
        <label className={backendTarget === 'springboot' ? 'backend-option selected' : 'backend-option'}>
          <input
            type="radio"
            name="backend-target"
            value="springboot"
            checked={backendTarget === 'springboot'}
            onChange={() => onBackendTargetChange('springboot')}
          />
          <span>Spring Boot</span>
        </label>
      </div>

      <label className="toggle-row">
        <input
          type="checkbox"
          checked={forceFailure}
          onChange={(event) => onForceFailureChange(event.target.checked)}
        />
        <span>Force payment failure</span>
      </label>
      <label className="toggle-row">
        <input
          type="checkbox"
          checked={forceLatency}
          onChange={(event) => onForceLatencyChange(event.target.checked)}
        />
        <span>Force slow payment latency</span>
      </label>

      <div className="button-row">
        <FaroUserAction name="checkout.submit" faroContext={{ backend: backendTarget, cartId, paymentMethod: 'card' }}>
          <button
            className="primary-button"
            type="button"
            onClick={onSubmit}
            disabled={status === 'loading'}
          >
            <Send size={18} />
            <span>{status === 'loading' ? 'Submitting' : 'Submit'}</span>
          </button>
        </FaroUserAction>
        <button className="secondary-button" type="button" onClick={onReset}>
          <RefreshCcw size={18} />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
