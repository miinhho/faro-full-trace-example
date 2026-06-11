import { useMemo, useRef } from 'react';
import { useFaroSignals, type FaroSignalAttributes } from 'faro-react-signals';
import type { BackendTarget } from '../model/types';

export function useCheckoutSignals(cartId: string, backend: BackendTarget) {
  const signals = useFaroSignals();
  const startedAt = useRef(performance.now());
  const baseAttributes = useMemo<FaroSignalAttributes>(
    () => ({
      backend,
      cartId,
      flow: 'checkout',
      paymentMethod: 'card',
    }),
    [backend, cartId],
  );

  const scoped = (attributes: FaroSignalAttributes = {}) => ({
    ...baseAttributes,
    ...attributes,
  });

  return {
    clicked: (attributes?: FaroSignalAttributes) => {
      startedAt.current = performance.now();
      signals.event('checkout.submit.clicked', scoped(attributes));
      signals.log(['checkout submit started'], scoped(attributes));
    },
    validationDuration: (durationMs: number) => {
      signals.measurement('checkout.client_validation.duration', durationMs, scoped({ unit: 'ms' }));
    },
    succeeded: (traceId?: string, orderId?: string) => {
      signals.event('checkout.submit.succeeded', scoped({ traceId: traceId ?? '', orderId: orderId ?? '' }));
      signals.log(['checkout success', traceId ?? ''], scoped({ traceId: traceId ?? '' }));
    },
    failed: (error: unknown, attributes?: FaroSignalAttributes) => {
      signals.error('checkout.submit.failed', error, scoped(attributes), undefined, 'both');
    },
    ended: (outcome: 'success' | 'failed') => {
      signals.event('checkout.submit.ended', scoped({ outcome }));
      signals.measurement(
        'checkout.submit.duration',
        Math.round(performance.now() - startedAt.current),
        scoped({ outcome, unit: 'ms' }),
      );
    },
  };
}
