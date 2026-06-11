import { context, type SpanAttributes, trace } from '@opentelemetry/api';
import type { CheckoutRequest } from './checkout.controller';

export function checkoutSpanOptions(request: CheckoutRequest, backend: string) {
  return {
    attributes: {
      'checkout.cart_id': request.cartId,
      'checkout.amount': request.amount,
      'checkout.currency': request.currency,
      'checkout.payment_method': request.paymentMethod,
      'checkout.backend': backend,
    },
  };
}

export function annotateCurrentSpan(attributes: SpanAttributes) {
  trace.getSpan(context.active())?.setAttributes(attributes);
}

export function currentTraceId() {
  return trace.getSpan(context.active())?.spanContext().traceId;
}
