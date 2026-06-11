import { HttpException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Span as OtelSpan } from 'nestjs-otel';
import { annotateCurrentSpan, checkoutSpanOptions, currentTraceId } from './checkout.telemetry';
import { CheckoutRequest } from './checkout.controller';
import { log } from './logger';

@Injectable()
export class CheckoutService {
  @OtelSpan('checkout.process', (request: CheckoutRequest) => checkoutSpanOptions(request, 'nestjs'))
  async checkout(request: CheckoutRequest) {
    const started = Date.now();

    try {
      log('info', 'checkout started', {
        cart_id: request.cartId,
        amount: request.amount,
        currency: request.currency,
      });

      await this.validateCart();
      const approval = await this.approveCheckout(request);

      const durationMs = Date.now() - started;
      annotateCurrentSpan({ 'checkout.duration_ms': durationMs });

      log('info', 'checkout completed', {
        cart_id: request.cartId,
        duration_ms: durationMs,
        approval_id: approval.approvalId,
        approval_status: approval.status,
      });

      return {
        status: 'confirmed',
        orderId: `ord_${request.cartId.slice(-6)}`,
        backend: 'nestjs',
        approval,
        traceId: currentTraceId(),
      };
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      log('error', 'checkout failed', {
        cart_id: request.cartId,
        error: err.message,
      });

      throw new HttpException(
        {
          status: 'failed',
          message: 'NestJS checkout failed',
          traceId: currentTraceId(),
        },
        502,
      );
    }
  }

  @OtelSpan('checkout.validate_cart')
  private async validateCart() {
    annotateCurrentSpan({ 'cart.item_count': 3 });
    await new Promise((resolve) => setTimeout(resolve, 35));
  }

  @OtelSpan('checkout.approve')
  private async approveCheckout(request: CheckoutRequest) {
    const latencyMs = request.forceLatency
      ? randomInt(900, 1500)
      : randomInt(80, 450);

    annotateCurrentSpan({
      'checkout.backend': 'nestjs',
      'checkout.latency_ms': latencyMs,
    });

    log('info', 'checkout approval started', {
      cart_id: request.cartId,
      latency_ms: latencyMs,
    });

    await new Promise((resolve) => setTimeout(resolve, latencyMs));

    const failed = request.forceFailure || Math.random() < 0.35;
    if (failed) {
      throw new Error('nestjs checkout approval failed');
    }

    return {
      status: 'approved',
      approvalId: `nest_${randomUUID().replace(/-/g, '').slice(0, 12)}`,
      latencyMs,
    };
  }
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
