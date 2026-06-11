package com.example.payment.checkout.api;

import com.example.payment.checkout.service.CheckoutService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(
    origins = "http://localhost:5173",
    allowedHeaders = {"content-type", "traceparent", "tracestate", "baggage"},
    exposedHeaders = {"traceparent"})
public class CheckoutController {
  private final CheckoutService checkoutService;

  public CheckoutController(CheckoutService checkoutService) {
    this.checkoutService = checkoutService;
  }

  @PostMapping("/api/checkout")
  public CheckoutResponse checkout(@RequestBody CheckoutRequest request) throws InterruptedException {
    return checkoutService.checkout(request);
  }
}
