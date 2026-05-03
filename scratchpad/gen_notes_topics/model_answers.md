## Model Answers

> Use this only after answering from memory. These are model answers, not scripts to memorize word-for-word.

### 1. Walk through normalizing a flat table for a real product.

Start by identifying entities, repeated attributes, and multi-valued fields. Put atomic values in each column, move repeating groups like images or prices into child tables, then separate lookup-like data such as card type, race, and attribute into referenced tables if that reduces redundancy and improves integrity. After that, remove transitive dependencies, check whether any many-to-many relationships need junction tables, and finish by adding constraints that enforce the intended model.

### 2. Explain how you would stop overselling the last inventory item.

The safe baseline is a transaction that locks or conditionally updates the inventory row so only one buyer can reserve the last copy. In practice, for checkout flows with external payment, I prefer reservation then confirmation: reserve inventory with an expiry, create the order in a pending state, confirm on successful payment, and release on failure or timeout. That avoids long transactions around payment calls while still preventing double-sell.

### 3. Design a retry-safe `POST /orders` endpoint.

Require an idempotency key from the client, store it with the request fingerprint and resulting order ID, and make the create path atomic so the same key returns the same logical result. Reject reused keys with different payloads, set a TTL or retention policy on the key table, and ensure downstream side effects such as emails or events are also idempotent or routed through an outbox.

### 4. A query got slower after adding an index. Give three plausible reasons.

The new index may have changed planner estimates and pushed the query onto a worse plan, especially if table statistics are stale. Extra indexes also increase write cost and bloat, which can indirectly slow mixed workloads. Another common issue is that the index is poorly ordered for the predicate shape, so the planner may attempt an index scan with lots of random IO and perform worse than a sequential scan.

### 5. Explain when you would choose a materialized view over Redis.

I use a materialized view when the expensive part is relational aggregation inside the database and I want a structured, queryable snapshot with transactional provenance. I use Redis when I need very low-latency key-value access, flexible TTL behavior, or caching for API responses and hot lookups. Materialized views fit reporting and dashboards better; Redis fits request-path acceleration better.

### 6. Your worker processed the same payment event twice. How do you make that safe?

Assume duplicate delivery is normal. Give each event a stable ID, persist processed event IDs or a deduplication key, and make the handler idempotent so applying it twice does not duplicate the business effect. If the handler mutates state, guard the transition with a uniqueness constraint or state-machine check and commit the dedup marker atomically with the side effect.

### 7. What makes a migration safe in a zero-downtime deployment?

A safe migration is backward compatible with both old and new application versions during rollout. That usually means expand first, then dual write or dual read as needed, backfill asynchronously, cut reads over after validation, and only remove old columns or constraints when all code paths have stopped using them. Safety also depends on rollback clarity and avoiding long blocking operations on hot tables.

### 8. What telemetry do you want on a high-value checkout path?

I want request-level logs with order and user-safe correlation IDs, metrics for latency, error rate, retry rate, payment failures, reservation failures, and dependency timings, plus traces spanning the API, database, cache, and external payment provider. I also want business counters such as orders attempted, orders completed, reservations expired, and duplicate idempotency key hits because technical success alone can hide business failure.

### 9. Why might you reject microservices for this product right now?

If the team is small, the domain is still changing, and the current pain is mostly code organization rather than scaling boundaries, microservices are usually a net loss. They add network failure modes, deployment complexity, distributed tracing burden, consistency problems, and operational overhead. A modular monolith often gives most of the boundary benefits without paying that tax too early.

### 10. What are the top three backend risks in this card-shop system?

The first is correctness under concurrency, especially overselling inventory or corrupting order state. The second is integration reliability around payments, retries, and duplicate event handling. The third is performance and operational visibility on hot paths such as search, checkout, and reporting, because weak observability turns normal scaling issues into long incidents.