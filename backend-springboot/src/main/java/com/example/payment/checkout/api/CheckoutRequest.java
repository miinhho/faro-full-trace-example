package com.example.payment.checkout.api;

public record CheckoutRequest(
    String cartId,
    double amount,
    String currency,
    String paymentMethod,
    boolean forceFailure,
    boolean forceLatency) {}
