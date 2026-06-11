import type { ReactNode } from 'react';
import {
  FaroErrorSignal,
  FaroEventSignal,
  FaroMeasurementSignal,
  FaroScreen,
} from 'faro-react-signals';
import type { BackendTarget, CheckoutResponse, CheckoutStatus } from '../model/types';

interface CheckoutTelemetryProps {
  amount: number;
  backendTarget: BackendTarget;
  cartId: string;
  children: ReactNode;
  clientValidationMs: number | null;
  error: Error | null;
  response: CheckoutResponse | null;
  status: CheckoutStatus;
}

export function CheckoutTelemetry({
  amount,
  backendTarget,
  cartId,
  children,
  clientValidationMs,
  error,
  response,
  status,
}: CheckoutTelemetryProps) {
  return (
    <FaroScreen name="checkout" routeTemplate="/checkout" title="Checkout">
      <FaroMeasurementSignal
        name="checkout.cart.total"
        value={amount}
        unit="usd"
        attributes={{ backend: backendTarget, cartId }}
      />
      <FaroEventSignal
        name="checkout.demo.reset"
        attributes={{ backend: backendTarget, cartId }}
        when={status === 'idle' && response === null && error === null}
      />
      <FaroErrorSignal
        name="checkout.submit.failed"
        error={error}
        attributes={{ backend: backendTarget, cartId, failureKind: 'payment_or_network' }}
        when={status === 'failed'}
      />
      {clientValidationMs !== null ? (
        <FaroMeasurementSignal
          name="checkout.client_validation.latest"
          value={clientValidationMs}
          unit="ms"
          attributes={{ backend: backendTarget, cartId }}
        />
      ) : null}
      {children}
    </FaroScreen>
  );
}
