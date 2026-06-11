import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { CheckoutService } from './checkout.service';

export interface CheckoutRequest {
  cartId: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  forceFailure?: boolean;
  forceLatency?: boolean;
}

@Controller('/api')
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @Post('/checkout')
  @HttpCode(200)
  checkout(@Body() request: CheckoutRequest) {
    return this.checkoutService.checkout(request);
  }
}
