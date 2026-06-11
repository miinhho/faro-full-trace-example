package com.example.payment.checkout.api;

import com.example.payment.checkout.domain.Approval;

public record CheckoutResponse(
    String status,
    String orderId,
    String backend,
    Approval approval,
    String traceId) {}
