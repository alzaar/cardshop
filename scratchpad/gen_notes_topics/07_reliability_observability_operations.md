## Block 7: Reliability, Observability, and Production Operations

### Core Topics

- timeouts, retries, and backoff
- circuit breaking and graceful degradation
- rate limiting and backpressure
- structured logging
- metrics, dashboards, alerts, and SLOs
- tracing and incident debugging

### Resources

- Google SRE Book: https://sre.google/sre-book/table-of-contents/
- OpenTelemetry Docs: https://opentelemetry.io/docs/
- Circuit Breaker pattern: https://martinfowler.com/bliki/CircuitBreaker.html

### Prompts

- Why are retries without idempotency dangerous?
- What is the difference between a symptom metric and a cause metric?
- Which logs belong in info, warn, and error?
- What should your first 15 minutes of an incident look like?

### Exercises

1. Define an SLI/SLO for order creation latency and error rate.
2. Specify the logs, metrics, and traces needed on checkout requests.
3. Design rate limiting for login and card search endpoints.
4. Write a runbook for "orders are timing out but DB CPU looks normal".
5. Describe a degraded mode when the recommendation service is unavailable.

### Practical Drill

Checkout latency spikes from 200ms to 3s, p95 DB query time is steady, and a new Redis-based inventory cache was recently released.

Explain how you would narrow the issue and what telemetry would disambiguate the cause.
