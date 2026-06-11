import {
  LogLevel,
  getWebInstrumentations,
  initializeFaro,
} from '@grafana/faro-web-sdk';
import {
  TracingInstrumentation,
  getDefaultOTELInstrumentations,
} from '@grafana/faro-web-tracing';
import {
  CompositePropagator,
  W3CBaggagePropagator,
  W3CTraceContextPropagator,
} from '@opentelemetry/core';
import { backendApiBaseUrls, faroUrl } from '../config';

export const faro = initializeFaro({
  url: faroUrl,
  app: {
    name: 'frontend-react',
    version: '1.0.0',
    environment: 'local',
  },
  instrumentations: [
    ...getWebInstrumentations({
      captureConsole: true,
    }),
    new TracingInstrumentation({
      propagator: new CompositePropagator({
        propagators: [
          new W3CTraceContextPropagator(),
          new W3CBaggagePropagator(),
        ],
      }),
      instrumentations: [
        ...getDefaultOTELInstrumentations({
          ignoreUrls: [new RegExp(escapeRegExp(faroUrl))],
          propagateTraceHeaderCorsUrls: Object.values(backendApiBaseUrls).map(
            (apiBaseUrl) => new RegExp(`^${escapeRegExp(apiBaseUrl)}/api/`),
          ),
          fetchInstrumentationOptions: {
            applyCustomAttributesOnSpan(span, request) {
              span.setAttribute('app.flow', 'checkout');
              span.setAttribute('http.request.source', 'browser-fetch');
              span.setAttribute('http.request.target', String(request));
            },
          },
        }),
      ],
    }),
  ],
});

faro.api.pushLog(['Faro initialized'], {
  level: LogLevel.INFO,
  context: {
    backendApiBaseUrls: JSON.stringify(backendApiBaseUrls),
    faroUrl,
  },
});

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
