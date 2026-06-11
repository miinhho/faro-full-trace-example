export type CheckoutStatus = 'idle' | 'loading' | 'success' | 'failed';
export type BackendTarget = 'nestjs' | 'springboot';

export interface CartItem {
  sku: string;
  name: string;
  qty: number;
  price: number;
}

export interface CheckoutResponse {
  status: string;
  orderId?: string;
  traceId?: string;
  backend?: BackendTarget;
  approval?: {
    approvalId: string;
    latencyMs: number;
    status: string;
  };
  message?: string;
}

export interface CheckoutRequest {
  cartId: string;
  amount: number;
  currency: 'USD';
  paymentMethod: 'card';
  forceFailure: boolean;
  forceLatency: boolean;
}
