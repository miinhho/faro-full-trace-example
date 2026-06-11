import { Package } from 'lucide-react';
import type { CartItem } from '../model/types';

interface OrderPanelProps {
  amount: number;
  cart: CartItem[];
}

export function OrderPanel({ amount, cart }: OrderPanelProps) {
  return (
    <div className="order-panel">
      <div className="panel-heading">
        <Package size={20} />
        <h2>Order</h2>
      </div>

      <div className="items">
        {cart.map((item) => (
          <div className="line-item" key={item.sku}>
            <div className="item-thumb">{item.qty}x</div>
            <div>
              <strong>{item.name}</strong>
              <span>{item.sku}</span>
            </div>
            <b>${item.qty * item.price}</b>
          </div>
        ))}
      </div>

      <div className="summary-row">
        <span>Total</span>
        <strong>${amount}</strong>
      </div>
    </div>
  );
}
