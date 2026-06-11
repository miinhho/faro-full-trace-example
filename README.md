# Grafana Faro Checkout Trace Example

React checkout 화면에서 Grafana Faro가 수집한 frontend telemetry를 LGTM stack의 backend trace/log와 연결해 보는 예시입니다.

“사용자 클릭 → frontend signal/log/error/measurement → browser API span → backend span → Loki log”가 같은 `trace_id`로 연결되는 흐름을 보여줍니다.

- `frontend`: React + Vite + Grafana Faro + `faro-react-signals`
- `backend-nestjs`: NestJS 11 + `nestjs-otel`
- `backend-springboot`: Spring Boot 3 + OpenTelemetry Spring Boot starter
- `observability`: Grafana, Loki, Tempo, OpenTelemetry Collector, Grafana Alloy Faro receiver

백엔드는 두 개가 있지만 서로 호출하지 않습니다. 같은 checkout API를 NestJS와 Spring Boot 양쪽에 각각 구현해서, React 애플리케이션이 둘 중 하나를 선택해 호출하는 구조입니다.

## 실행

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Grafana: http://localhost:3000
- Faro receiver: http://localhost:12347/collect
- NestJS API: http://localhost:3001/api/checkout
- Spring Boot API: http://localhost:8081/api/checkout

Grafana는 anonymous admin으로 열립니다.

## 테스트

1. Frontend에서 backend target을 `NestJS` 또는 `Spring Boot`로 선택합니다.
2. `Submit`을 누릅니다.
3. 필요하면 `Force payment failure`, `Force slow payment latency`를 켭니다.
4. 화면에 표시된 `traceId`를 Grafana에서 조회합니다.

Frontend는 Faro로 user action, custom event, log, error, measurement를 전송합니다. Browser `fetch` span은 Faro tracing auto instrumentation이 만들고, W3C `traceparent`, `tracestate`, `baggage`를 선택한 backend API로 전파합니다.

## Grafana에서 보기

Tempo에서 trace 조회:

```traceql
{ trace_id = "복사한_trace_id" }
```

Loki에서 같은 trace 로그 조회:

```logql
{service_name=~"frontend-react|backend-nestjs|backend-springboot"} | json | trace_id="복사한_trace_id"
```

Tempo datasource에는 trace-to-logs correlation이 설정되어 있습니다. Trace 화면에서 관련 Loki 로그로 이동할 수 있습니다.

`trace_id`는 Loki label로 넣지 않습니다. 로그 body field로만 남기고, label은 `service_name`, `deployment_environment`처럼 cardinality가 낮은 값만 사용합니다.

## Trace 구조

NestJS 선택 시:

```text
frontend-react HTTP POST /api/checkout
  backend-nestjs POST /api/checkout
    backend-nestjs checkout.process
      backend-nestjs checkout.validate_cart
      backend-nestjs checkout.approve
```

Spring Boot 선택 시:

```text
frontend-react HTTP POST /api/checkout
  backend-springboot POST /api/checkout
    backend-springboot checkout.process
      backend-springboot checkout.approve
```

## 예시 로그

```json
{
  "level": "info",
  "service.name": "backend-nestjs",
  "trace_id": "4b8f...",
  "span_id": "91d2...",
  "message": "checkout completed",
  "cart_id": "cart_12345678"
}
```
