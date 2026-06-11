package com.example.payment.checkout.service;

import com.example.payment.checkout.api.CheckoutRequest;
import com.example.payment.checkout.api.CheckoutResponse;
import com.example.payment.checkout.domain.Approval;
import com.example.payment.checkout.observability.CheckoutTelemetry;
import io.opentelemetry.instrumentation.annotations.WithSpan;
import java.util.concurrent.ThreadLocalRandom;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class CheckoutService {
  private static final Logger logger = LoggerFactory.getLogger(CheckoutService.class);
  private final CheckoutApprovalService approvalService;

  public CheckoutService(CheckoutApprovalService approvalService) {
    this.approvalService = approvalService;
  }

  @WithSpan("checkout.process")
  public CheckoutResponse checkout(CheckoutRequest request) throws InterruptedException {
    int latencyMs = request.forceLatency()
        ? ThreadLocalRandom.current().nextInt(900, 1500)
        : ThreadLocalRandom.current().nextInt(80, 450);

    CheckoutTelemetry.annotateCheckout(request, "springboot", latencyMs);
    logger.info("spring checkout started cart_id={} amount={} latency_ms={}",
        request.cartId(), request.amount(), latencyMs);

    Approval approval = approvalService.approve(request, latencyMs);
    logger.info("spring checkout approved cart_id={} approval_id={}", request.cartId(), approval.approvalId());

    return new CheckoutResponse(
        "confirmed",
        "ord_" + suffix(request.cartId()),
        "springboot",
        approval,
        CheckoutTelemetry.traceId());
  }

  private static String suffix(String value) {
    if (value == null || value.length() <= 6) {
      return value == null ? "unknown" : value;
    }
    return value.substring(value.length() - 6);
  }
}
