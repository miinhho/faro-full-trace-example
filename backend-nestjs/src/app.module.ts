import { Module } from '@nestjs/common';
import { OpenTelemetryModule } from 'nestjs-otel';
import { CheckoutController } from './checkout.controller';
import { CheckoutService } from './checkout.service';

@Module({
  imports: [
    OpenTelemetryModule.forRoot({
      metrics: {
        hostMetrics: false,
      },
    }),
  ],
  controllers: [CheckoutController],
  providers: [CheckoutService],
})
export class AppModule {}
