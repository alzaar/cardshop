## Block 9: Testing, Migrations, and Delivery

### Core Topics

- unit, integration, contract, and end-to-end testing
- repository tests vs service tests
- testcontainers and ephemeral DBs
- backward-compatible migrations
- expand-and-contract strategy
- zero-downtime deploys and rollback planning
- CI pipeline design

### Resources

- Testcontainers Docs: https://testcontainers.com/
- Expand and Contract pattern: https://www.prisma.io/dataguide/types/relational/expand-and-contract-pattern
- Continuous Delivery: https://www.thoughtworks.com/continuous-delivery

### Prompts

- What should a unit test mock, and what should remain real?
- Why are database migrations risky in production?
- What makes a migration backward compatible?
- How do you deploy schema changes while old and new versions overlap?

### Exercises

1. Write a test strategy for order creation.
2. Define which tests run on every PR and which run nightly.
3. Plan a zero-downtime rename of a hot column.
4. Create an integration test that verifies transaction rollback on failure.
5. Explain how to seed realistic test data without brittle fixtures.

### Practical Drill

Split `orders.total_price` into `subtotal`, `tax_total`, and `grand_total` without downtime.

Write the plan in phases:

- schema expansion
- dual write
- read switch
- backfill
- cleanup
