## Block 2: Indexing and Query Performance

### Core Topics

- B-tree indexes and when they help
- composite indexes and left-prefix behavior
- partial indexes
- covering indexes with `INCLUDE`
- `EXPLAIN` and `EXPLAIN ANALYZE`
- selectivity and cardinality
- N+1 query patterns

### Resources

- PostgreSQL Docs - Using EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html
- PostgreSQL Docs - Indexes: https://www.postgresql.org/docs/current/indexes.html
- PostgreSQL Docs - Multicolumn Indexes: https://www.postgresql.org/docs/current/indexes-multicolumn.html
- Use The Index, Luke: https://use-the-index-luke.com/

### Prompts

- Why might a query ignore an index and choose a sequential scan?
- How do you decide column order in a composite index?
- When is a partial index better than a full index?
- What are the costs of too many indexes?
- What would you check first if a previously fast query slowed down?

### Exercises

1. Write a query for recent paid orders by user and design the supporting index.
2. Compare these indexes and explain which workload each helps.

```sql
CREATE INDEX idx_orders_user_status_created_at ON orders (user_id, status, created_at DESC);
CREATE INDEX idx_orders_status_created_at ON orders (status, created_at DESC);
```

3. Create a partial index for common reporting on `status = 'paid'`.
4. Run `EXPLAIN ANALYZE` on a join-heavy query and explain the slowest node.
5. Rewrite an endpoint suffering from N+1 queries into a bounded query plan.

### Practical Drill

You have a 500M-row `orders` table. A dashboard query filters by `status`, `created_at`, and `country`.

Explain:

- which stats you want first
- which indexes you would test
- whether partitioning belongs in the answer
- how you would prove the improvement is real
