import { useMemo, useState } from 'react';
import { submitCheckoutRequest } from '../api/checkoutApi';
import { checkoutCart, getCartTotal } from '../model/cart';
import type { BackendTarget, CheckoutResponse, CheckoutStatus } from '../model/types';
import { runWithCheckoutBaggage } from '../telemetry/checkoutBaggage';
import { useCheckoutSignals } from '../telemetry/useCheckoutSignals';

export function useCheckoutFlow() {
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [backendTarget, setBackendTarget] = useState<BackendTarget>('nestjs');
  const [forceFailure, setForceFailure] = useState(false);
  const [forceLatency, setForceLatency] = useState(false);
  const [response, setResponse] = useState<CheckoutResponse | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [clientValidationMs, setClientValidationMs] = useState<number | null>(null);

  const cartId = useMemo(() => `cart_${crypto.randomUUID().slice(0, 8)}`, []);
  const amount = useMemo(() => getCartTotal(checkoutCart), []);
  const checkoutSignals = useCheckoutSignals(cartId, backendTarget);

  async function submitCheckout() {
    setStatus('loading');
    setResponse(null);
    setError(null);

    const validationStart = performance.now();
    checkoutSignals.clicked({
      forceFailure: String(forceFailure),
      forceLatency: String(forceLatency),
    });

    const validationMs = Math.round(performance.now() - validationStart + 12);
    setClientValidationMs(validationMs);
    checkoutSignals.validationDuration(validationMs);
    console.info('frontend checkout submit', { cartId, amount, forceFailure, forceLatency });

    try {
      const result = await runWithCheckoutBaggage(
        { backend: backendTarget, cartId, paymentMethod: 'card' },
        () =>
          submitCheckoutRequest(backendTarget, {
            cartId,
            amount,
            currency: 'USD',
            paymentMethod: 'card',
            forceFailure,
            forceLatency,
          }),
      );

      setResponse(result);
      setStatus('success');
      checkoutSignals.succeeded(result.traceId, result.orderId);
      checkoutSignals.ended('success');
    } catch (err) {
      const checkoutError = err instanceof Error ? err : new Error(String(err));
      setError(checkoutError);
      setStatus('failed');
      checkoutSignals.failed(checkoutError, {
        forceFailure: String(forceFailure),
      });
      checkoutSignals.ended('failed');
      console.error('frontend checkout failed', checkoutError);
    }
  }

  function resetDemo() {
    setStatus('idle');
    setResponse(null);
    setError(null);
    setClientValidationMs(null);
  }

  return {
    amount,
    backendTarget,
    cart: checkoutCart,
    cartId,
    clientValidationMs,
    error,
    failed: status === 'failed',
    forceFailure,
    forceLatency,
    response,
    resetDemo,
    setForceFailure,
    setForceLatency,
    setBackendTarget,
    status,
    submitCheckout,
  };
}
