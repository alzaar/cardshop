## Block 1: Data Modeling and Schema Design

### Core Topics

- normalization: 1NF, 2NF, 3NF, BCNF
- entity relationships and junction tables
- lookup tables vs enums vs free text
- constraints and foreign keys
- OLTP vs OLAP modeling
- views, materialized views, and partitioning

### Resources

- PostgreSQL Tutorial - Normalization: https://www.postgresqltutorial.com/postgresql-tutorial/postgresql-normalization/
- PostgreSQL Docs - Constraints: https://www.postgresql.org/docs/current/ddl-constraints.html
- PostgreSQL Docs - CREATE VIEW: https://www.postgresql.org/docs/current/sql-createview.html
- PostgreSQL Docs - Materialized Views: https://www.postgresql.org/docs/current/sql-creatematerializedview.html
- PostgreSQL Docs - Partitioning: https://www.postgresql.org/docs/current/ddl-partitioning.html
- AWS Redshift - Star Schema Design: https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-star-schema.html

### Prompts

- When should you normalize to 3NF, and when is denormalization justified?
- What are the practical trade-offs between star and snowflake schemas?
- When would you choose `ON DELETE CASCADE` vs `RESTRICT` vs `SET NULL`?
- What problem does partitioning solve that normalization does not?
- Why might you expose a view to analysts instead of raw tables?

### Exercises

1. Start from a flat `yugioh` table and normalize it to 3NF.
2. Add card images, card prices, sets, rarities, and archetypes without violating 1NF.
3. Create a star schema for sales analytics and write a revenue-by-card-type query.
4. Convert that star schema to a snowflake schema and explain the new join cost.
5. Create a materialized view for dashboard metrics and describe a refresh strategy.

### Practical Drill

Design a schema for a card shop where:

- a card can exist in multiple printings and rarities
- inventory is tracked per physical listing
- orders preserve the exact paid price
- analysts need revenue reporting without customer PII

Write:

- the core tables
- the critical constraints
- one analyst-facing view
- one materialized view
- one partitioning decision and why it helps
