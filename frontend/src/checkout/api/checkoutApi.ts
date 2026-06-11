import { backendApiBaseUrls } from '../../config';
import type { BackendTarget, CheckoutRequest, CheckoutResponse } from '../model/types';

export async function submitCheckoutRequest(target: BackendTarget, request: CheckoutRequest) {
  const response = await fetch(`${backendApiBaseUrls[target]}/api/checkout`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  const payload = (await response.json()) as CheckoutResponse;
  if (!response.ok) {
    throw new Error(payload.message ?? `Checkout failed with HTTP ${response.status}`);
  }

  return payload;
}
