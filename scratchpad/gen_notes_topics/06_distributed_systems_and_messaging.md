## Block 6: Distributed Systems and Messaging

### Core Topics

- consistency vs availability trade-offs
- delivery guarantees and deduplication
- event ordering concerns
- sagas and multi-step workflows
- service boundaries and ownership
- when to stay modular instead of splitting to microservices

### Resources

- Designing Data-Intensive Applications, chapters on replication and distributed systems
- Saga Pattern: https://microservices.io/patterns/data/saga.html
- Event-Driven Architecture overview: https://developer.confluent.io/learn-more/podcasts/what-is-event-driven-architecture/

### Prompts

- Why is exactly-once usually more marketing than reality?
- When does eventual consistency become unacceptable?
- What belongs in an event payload?
- When should a system stay a modular monolith?

### Exercises

1. Design order placement across inventory, payment, and notification services.
2. Choose sync HTTP vs async events for each boundary.
3. Model an idempotent event consumer with a deduplication table.
4. Explain recovery after a consumer crash with partial side effects.
5. Draw a saga for checkout and refund.

### Practical Drill

You are asked to split a working monolith into services.

Push back by explaining:

- what pain justifies the split
- what you would modularize first without network boundaries
- which new failure modes microservices introduce
