import { OrderPanel } from '../components/OrderPanel';
import { PageHeading } from '../components/PageHeading';
import { PaymentPanel } from '../components/PaymentPanel';
import { TelemetryPanel } from '../components/TelemetryPanel';
import { useCheckoutFlow } from '../hooks/useCheckoutFlow';
import { CheckoutTelemetry } from '../telemetry/CheckoutTelemetry';

export function CheckoutPage() {
  const checkout = useCheckoutFlow();

  return (
    <CheckoutTelemetry
      amount={checkout.amount}
      backendTarget={checkout.backendTarget}
      cartId={checkout.cartId}
      clientValidationMs={checkout.clientValidationMs}
      error={checkout.error}
      response={checkout.response}
      status={checkout.status}
    >
      <main className="app-shell">
        <section className="checkout-grid">
          <div className="checkout-main">
            <PageHeading status={checkout.status} />
            <OrderPanel amount={checkout.amount} cart={checkout.cart} />
            <PaymentPanel
              backendTarget={checkout.backendTarget}
              cartId={checkout.cartId}
              forceFailure={checkout.forceFailure}
              forceLatency={checkout.forceLatency}
              onBackendTargetChange={checkout.setBackendTarget}
              onForceFailureChange={checkout.setForceFailure}
              onForceLatencyChange={checkout.setForceLatency}
              onReset={checkout.resetDemo}
              onSubmit={checkout.submitCheckout}
              status={checkout.status}
            />
          </div>

          <TelemetryPanel
            backendTarget={checkout.backendTarget}
            error={checkout.error}
            response={checkout.response}
            status={checkout.status}
          />
        </section>
      </main>
    </CheckoutTelemetry>
  );
}
