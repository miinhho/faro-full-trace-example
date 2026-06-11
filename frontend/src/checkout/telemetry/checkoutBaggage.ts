import { context, propagation, type BaggageEntry, type Context } from '@opentelemetry/api';

interface CheckoutBaggage {
  backend: string;
  cartId: string;
  paymentMethod: string;
}

export function runWithCheckoutBaggage<T>(
  baggage: CheckoutBaggage,
  callback: () => T,
) {
  return context.with(
    withBaggage(context.active(), {
      'checkout.cart_id': baggage.cartId,
      'checkout.backend': baggage.backend,
      'checkout.flow': 'checkout',
      'checkout.payment_method': baggage.paymentMethod,
    }),
    callback,
  );
}

function withBaggage(parentContext: Context, baggage: Record<string, string>) {
  return propagation.setBaggage(
    parentContext,
    propagation.createBaggage(
      Object.fromEntries(
        Object.entries(baggage).map(([key, value]) => [key, { value } satisfies BaggageEntry]),
      ),
    ),
  );
}
