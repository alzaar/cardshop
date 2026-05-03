## Block 3: Transactions, Isolation, and Concurrency

### Core Topics

- ACID in operational terms
- transaction boundaries in service code
- isolation levels and anomalies
- optimistic vs pessimistic locking
- deadlocks and retries
- inventory reservation and oversell prevention

### Resources

- PostgreSQL Docs - Transaction Isolation: https://www.postgresql.org/docs/current/transaction-iso.html
- PostgreSQL Docs - Explicit Locking: https://www.postgresql.org/docs/current/explicit-locking.html
- Designing Data-Intensive Applications, chapters on transactions and consistency

### Prompts

- What isolation level do you use by default and why?
- When is `SELECT ... FOR UPDATE` appropriate?
- What does optimistic locking look like in application code?
- How do deadlocks happen even when each statement looks reasonable?
- How do you prevent overselling inventory during concurrent checkout?

### Exercises

1. Model a checkout transaction that decrements inventory and creates an order atomically.
2. Write pseudocode to retry a transaction after a deadlock or serialization failure.
3. Add a `version` column and show optimistic concurrency control.
4. Explain a lost update under `READ COMMITTED`.
5. Design an inventory reservation table with expiry semantics.

### Practical Drill

Implement a checkout flow where:

- two users may buy the last copy at the same time
- payment may succeed after your DB transaction ends
- failed payment must release reserved stock

Choose between direct decrement, reservation-confirmation, or queue-based serialization and defend the trade-off.
