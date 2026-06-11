package com.example.payment.checkout.domain;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.server.ResponseStatusException;

@ResponseStatus(HttpStatus.PAYMENT_REQUIRED)
public class CheckoutFailedException extends ResponseStatusException {
  public CheckoutFailedException(String reason) {
    super(HttpStatus.PAYMENT_REQUIRED, reason);
  }
}
