package com.example.payment.checkout.service;

import com.example.payment.checkout.api.CheckoutRequest;
import com.example.payment.checkout.domain.Approval;
import com.example.payment.checkout.domain.CheckoutFailedException;
import com.example.payment.checkout.observability.CheckoutTelemetry;
import io.opentelemetry.instrumentation.annotations.WithSpan;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
class CheckoutApprovalService {
  private static final Logger logger = LoggerFactory.getLogger(CheckoutApprovalService.class);

  @WithSpan("checkout.approve")
  Approval approve(CheckoutRequest request, int latencyMs) throws InterruptedException {
    CheckoutTelemetry.annotateApproval("springboot", latencyMs);
    Thread.sleep(latencyMs);

    boolean failed = request.forceFailure() || ThreadLocalRandom.current().nextDouble() < 0.35;
    if (failed) {
      RuntimeException error = new RuntimeException("spring checkout approval failed");
      logger.error("spring checkout failed cart_id={} reason={}", request.cartId(), error.getMessage());
      throw new CheckoutFailedException(error.getMessage());
    }

    String approvalId = "spring_" + UUID.randomUUID().toString().replace("-", "").substring(0, 12);
    return new Approval("approved", approvalId, latencyMs);
  }
}
