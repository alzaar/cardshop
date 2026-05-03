## Senior Backend Interview General Notes

> This is now the hub file. Use it to track progress, then work the detailed topic files in `scratchpad/gen_notes_topics/`.

---

## How To Use This Pack

1. Work one topic file at a time.
2. Read 1-2 resources before answering prompts.
3. Complete at least one exercise in code, SQL, or diagram form.
4. Use the model answers only after you have answered from memory.
5. Revisit weak areas until you can explain the trade-offs cleanly in under 3 minutes.

Detailed topic files:

- [01_data_modeling.md](gen_notes_topics/01_data_modeling.md)
- [02_indexing_and_performance.md](gen_notes_topics/02_indexing_and_performance.md)
- [03_transactions_and_concurrency.md](gen_notes_topics/03_transactions_and_concurrency.md)
- [04_api_and_service_design.md](gen_notes_topics/04_api_and_service_design.md)
- [05_caching_queues_background_jobs.md](gen_notes_topics/05_caching_queues_background_jobs.md)
- [06_distributed_systems_and_messaging.md](gen_notes_topics/06_distributed_systems_and_messaging.md)
- [07_reliability_observability_operations.md](gen_notes_topics/07_reliability_observability_operations.md)
- [08_security_and_authorization.md](gen_notes_topics/08_security_and_authorization.md)
- [09_testing_migrations_delivery.md](gen_notes_topics/09_testing_migrations_delivery.md)
- [10_system_design_drills.md](gen_notes_topics/10_system_design_drills.md)
- [model_answers.md](gen_notes_topics/model_answers.md)

---

## Topic Checklist

- [ ] Block 1: Data modeling and schema design
- [ ] Block 2: Indexing and query performance
- [ ] Block 3: Transactions, isolation, and concurrency
- [ ] Block 4: API and service design
- [ ] Block 5: Caching, queues, and background jobs
- [ ] Block 6: Distributed systems and messaging
- [ ] Block 7: Reliability, observability, and operations
- [ ] Block 8: Security and authorization
- [ ] Block 9: Testing, migrations, and delivery
- [ ] Block 10: System design drills
- [ ] Mock interview set completed once from memory
- [ ] Mock interview set repeated after review

---

## 4-Week Checklist

### Week 1: Data and SQL

- [ ] Finish [01_data_modeling.md](gen_notes_topics/01_data_modeling.md)
- [ ] Finish [02_indexing_and_performance.md](gen_notes_topics/02_indexing_and_performance.md)
- [ ] Run `EXPLAIN ANALYZE` on at least five queries
- [ ] Do one whiteboard or written trade-off drill
- [ ] Re-answer one schema question without notes

### Week 2: Transactions and APIs

- [ ] Finish [03_transactions_and_concurrency.md](gen_notes_topics/03_transactions_and_concurrency.md)
- [ ] Finish [04_api_and_service_design.md](gen_notes_topics/04_api_and_service_design.md)
- [ ] Write one retry-safe order flow
- [ ] Practice one concurrency failure story
- [ ] Re-answer one API design question without notes

### Week 3: Async Systems and Ops

- [ ] Finish [05_caching_queues_background_jobs.md](gen_notes_topics/05_caching_queues_background_jobs.md)
- [ ] Finish [06_distributed_systems_and_messaging.md](gen_notes_topics/06_distributed_systems_and_messaging.md)
- [ ] Finish [07_reliability_observability_operations.md](gen_notes_topics/07_reliability_observability_operations.md)
- [ ] Write one outbox design and one runbook
- [ ] Practice one incident-debugging story

### Week 4: Security, Delivery, and System Design

- [ ] Finish [08_security_and_authorization.md](gen_notes_topics/08_security_and_authorization.md)
- [ ] Finish [09_testing_migrations_delivery.md](gen_notes_topics/09_testing_migrations_delivery.md)
- [ ] Finish [10_system_design_drills.md](gen_notes_topics/10_system_design_drills.md)
- [ ] Answer the full mock interview set before reading [model_answers.md](gen_notes_topics/model_answers.md)
- [ ] Re-answer the weakest five questions after review

---

## Interview Readiness Standard

You are ready when you can do all of this without bluffing:

- explain schema trade-offs and constraints with specific examples
- reason about indexes, query plans, and why a query is slow
- define transaction boundaries and concurrency protections clearly
- design retry-safe APIs and async workflows
- discuss caching, queues, and distributed consistency honestly
- define observability and incident response expectations
- explain authorization, least privilege, and backend security risks
- walk through safe migrations and deployment sequencing
- defend a system design under changing scale and failure constraints

If one of those still feels vague, go back to the corresponding topic file and redo the drill before moving on.
