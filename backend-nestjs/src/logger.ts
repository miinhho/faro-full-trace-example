import { context, propagation, trace } from '@opentelemetry/api';

type LogLevel = 'info' | 'warn' | 'error';

export function log(level: LogLevel, message: string, fields: Record<string, unknown> = {}) {
  const spanContext = trace.getSpan(context.active())?.spanContext();
  const baggage = propagation.getBaggage(context.active());

  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    'service.name': process.env.OTEL_SERVICE_NAME ?? 'backend-nestjs',
    trace_id: spanContext?.traceId ?? '',
    span_id: spanContext?.spanId ?? '',
    baggage: baggage
      ? Object.fromEntries(baggage.getAllEntries().map(([key, entry]) => [key, entry.value]))
      : {},
    ...fields,
  };

  const line = JSON.stringify(payload);
  if (level === 'error') {
    console.error(line);
    return;
  }
  if (level === 'warn') {
    console.warn(line);
    return;
  }
  console.log(line);
}
