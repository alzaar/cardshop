## Block 5: Caching, Queues, and Background Jobs

### Core Topics

- cache-aside, write-through, write-behind
- invalidation strategies
- TTL, stampede protection, stale reads
- background jobs and retry semantics
- outbox pattern
- async workflows for notifications, indexing, and analytics

### Resources

- Redis Caching Patterns: https://redis.io/learn/howtos/solutions/caching
- Transactional Outbox Pattern: https://microservices.io/patterns/data/transactional-outbox.html
- Queue-Based Load Leveling: https://learn.microsoft.com/azure/architecture/patterns/queue-based-load-leveling

### Prompts

- When is cache-aside sufficient, and when is it risky?
- What causes a cache stampede and how do you mitigate it?
- Why is the outbox pattern safer than "write DB then publish event"?
- Which flows should move to background jobs?

### Exercises

1. Cache card details and search facets with TTL and invalidation rules.
2. Design a background job for refreshing aggregated pricing data.
3. Model an outbox table for order-created events.
4. Add retry behavior and poison-message handling for an email worker.
5. Explain how to keep Redis and PostgreSQL reasonably consistent.

### Practical Drill

Your `/cards/:id` endpoint is hot and mostly read-only, but prices change every few minutes.

Define:

- what gets cached
- the cache key shape
- the invalidation strategy
- the acceptable staleness window
- the degraded behavior if Redis is unavailable
