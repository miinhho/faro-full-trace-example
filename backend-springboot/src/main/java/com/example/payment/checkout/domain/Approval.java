package com.example.payment.checkout.domain;

public record Approval(String status, String approvalId, int latencyMs) {}
