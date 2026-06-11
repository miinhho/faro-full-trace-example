import { AlertTriangle, CheckCircle2, Gauge } from 'lucide-react';
import type { BackendTarget, CheckoutResponse, CheckoutStatus } from '../model/types';

interface TelemetryPanelProps {
  backendTarget: BackendTarget;
  error: Error | null;
  response: CheckoutResponse | null;
  status: CheckoutStatus;
}

export function TelemetryPanel({ backendTarget, error, response, status }: TelemetryPanelProps) {
  const targetLabel = backendTarget === 'nestjs' ? 'NestJS' : 'Spring Boot';

  return (
    <aside className="telemetry-panel">
      <div className="panel-heading">
        <Gauge size={20} />
        <h2>Telemetry result</h2>
      </div>

      {status === 'success' && response ? (
        <div className="result success">
          <CheckCircle2 size={22} />
          <div>
            <strong>Checkout confirmed</strong>
            <span>Backend</span>
            <code>{response.backend ?? backendTarget}</code>
            <span>Trace ID</span>
            <code>{response.traceId}</code>
          </div>
        </div>
      ) : null}

      {status === 'failed' && error ? (
        <div className="result failed">
          <AlertTriangle size={22} />
          <div>
            <strong>Checkout failed</strong>
            <span>{error.message}</span>
          </div>
        </div>
      ) : null}

      <dl className="trace-steps">
        <div>
          <dt>1. Faro user action</dt>
          <dd>checkout.submit</dd>
        </div>
        <div>
          <dt>2. Browser API span</dt>
          <dd>POST /api/checkout</dd>
        </div>
        <div>
          <dt>3. NestJS span</dt>
          <dd>{backendTarget === 'nestjs' ? 'checkout.process' : 'not used'}</dd>
        </div>
        <div>
          <dt>4. Spring Boot span</dt>
          <dd>{backendTarget === 'springboot' ? 'POST /api/checkout' : 'not used'}</dd>
        </div>
        <div>
          <dt>5. Selected backend</dt>
          <dd>{targetLabel}</dd>
        </div>
        <div>
          <dt>6. Loki logs</dt>
          <dd>same trace_id in JSON body</dd>
        </div>
      </dl>
    </aside>
  );
}
