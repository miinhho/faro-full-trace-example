package com.example.payment.checkout.observability;

import com.example.payment.checkout.api.CheckoutRequest;
import io.opentelemetry.api.trace.Span;

public final class CheckoutTelemetry {
  private CheckoutTelemetry() {}

  public static void annotateCheckout(CheckoutRequest request, String backend, int latencyMs) {
    Span.current()
        .setAttribute("checkout.cart_id", request.cartId())
        .setAttribute("checkout.amount", request.amount())
        .setAttribute("checkout.currency", request.currency())
        .setAttribute("checkout.payment_method", request.paymentMethod())
        .setAttribute("checkout.backend", backend)
        .setAttribute("checkout.latency_ms", latencyMs);
  }

  public static void annotateApproval(String backend, int latencyMs) {
    Span.current()
        .setAttribute("checkout.backend", backend)
        .setAttribute("checkout.latency_ms", latencyMs);
  }

  public static String traceId() {
    return Span.current().getSpanContext().getTraceId();
  }
}
