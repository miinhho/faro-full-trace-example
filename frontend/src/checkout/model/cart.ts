import type { CartItem } from './types';

export const checkoutCart: CartItem[] = [
  { sku: 'sku-obsv-hoodie', name: 'Observability Hoodie', qty: 1, price: 68 },
  { sku: 'sku-trace-mug', name: 'Trace Context Mug', qty: 2, price: 18 },
  { sku: 'sku-loki-sticker', name: 'Loki Label Pack', qty: 1, price: 9 },
];

export function getCartTotal(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.qty * item.price, 0);
}
