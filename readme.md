# Yu-Gi-Oh! Card Shop Backend

A REST API for serving Yu-Gi-Oh card data from PostgreSQL. Built as a learning project for Express 5 + TypeScript + PostgreSQL API design patterns.

## Tech Stack

- **Express 5** — HTTP framework
- **TypeScript** (strict mode) — type safety
- **PostgreSQL** via `pg-promise` — database
- **Zod** — query parameter validation
- **Nodemon + ts-node** — dev workflow

## Architecture

```
main.ts → mounts /cards route
  └─ cards.controller.ts → validates query, calls service
      └─ cardService.ts → builds SQL, queries DB
          └─ db/index.ts → pg-promise connection pool
```

## What's Done

- [x] Express server setup with middleware
- [x] Zod query validation middleware (`cursor`, `limit`, `order`)
- [x] Cursor-based pagination on `GET /cards`
- [x] Service layer abstraction (controllers → services → DB)
- [x] Async error handling middleware
- [x] TypeScript type augmentation on Express `Request`
- [x] Environment variable config via dotenv

## Learning Roadmap

This project is the **playground** for mastering database design, SQL, and eventually LLM/RAG concepts. The Yu-Gi-Oh card shop schema is the exercise ground — every concept gets applied here.

Blocks are ordered by **interview ROI**, not linearly. Each block builds confidence before the next.

### How Each Block Works

```
1. Concept    — Architect explains it (concise, not textbook)
2. Exercise   — .sql file with placeholder queries to fill in
3. Review     — Architect critiques your solution
4. Teach-back — Explain it back as if to a junior dev (if you can't, you don't own it)
5. Interview  — Cold interview-style question combining recent topics
```

**Rules:**
- Write before you look — attempt placeholders first, struggle is where learning happens
- Every concept uses YOUR card shop data, not abstract examples
- Interview drills after every 2-3 topics (not just at the end)

---

### Block 1: Schema Design & Modeling (Interview Critical)

> Where interviews START. "Design a schema for X." This is the #1 skill.

- [ ] **1.1** Normalize the flat `yugioh` table into proper relational tables
  - Cards, CardTypes, Attributes, Archetypes, Sets, Rarities
  - Practice identifying 1NF → 2NF → 3NF → BCNF violations and fixing them
- [ ] **1.2** Draw an ERD for the card shop domain
  - Identify entities, relationships, cardinality (1:1, 1:M, M:M)
  - Practice: "Design a schema for X" interview questions
- [ ] **1.3** Junction/bridge tables for M:M relationships
  - Cards ↔ Sets (a card appears in many sets, a set has many cards)
  - Cards ↔ Archetypes
- [ ] **1.4** Constraints & data integrity
  - PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT
  - ON DELETE CASCADE vs RESTRICT vs SET NULL — when to use each
- [ ] **1.5** Design exercise: Add a `users`, `orders`, `inventory` schema
  - Practice: "Design an e-commerce DB" (classic interview question)
  - Denormalization trade-offs: when and why to break normal forms
- [ ] **Interview drill:** "Design a schema for a card trading marketplace" (whiteboard-style, timed)

---

### Block 2: JOINs & Aggregation (Interview Bread & Butter)

> The foundation everything else builds on. Quickly identify gaps, then drill.

- [ ] **2.1** All JOIN types with real exercises
  - INNER, LEFT, RIGHT, FULL OUTER, CROSS
  - Self-joins (e.g., find cards with same ATK as another card)
  - Anti-joins: `LEFT JOIN ... WHERE IS NULL` vs `NOT EXISTS` vs `NOT IN`
- [ ] **2.2** Aggregation mastery
  - GROUP BY with HAVING
  - Aggregate across joins (e.g., "count cards per set, filter sets with > 50 cards")
  - DISTINCT vs GROUP BY — performance and correctness
- [ ] **2.3** Set operations
  - UNION, UNION ALL, INTERSECT, EXCEPT
  - When to use each, performance implications
- [ ] **Interview drill:** "Find cards that have never been purchased" (anti-join, cold)

---

### Block 3: Window Functions (HIGHEST Interview ROI)

> THE differentiator in SQL interviews. Most candidates can't do these fluently. We drill hard.

- [ ] **3.1** ROW_NUMBER, RANK, DENSE_RANK — differences and use cases
- [ ] **3.2** LAG, LEAD — compare current row to previous/next
- [ ] **3.3** SUM/AVG/COUNT OVER (PARTITION BY ... ORDER BY ...)
  - Running totals, moving averages
- [ ] **3.4** NTILE for bucketing
- [ ] **3.5** Advanced filtering with window functions
  - CASE WHEN in SELECT, WHERE, ORDER BY, aggregation
  - COALESCE, NULLIF — null handling patterns
  - FILTER clause with aggregates (PostgreSQL)
  - Conditional aggregation (`SUM(CASE WHEN ...)`)
- [ ] **3.6** Pivot / unpivot patterns
  - Crosstab queries using CASE + aggregation
  - PostgreSQL `tablefunc` extension
- [ ] **Exercise:** "Find the 2nd most expensive card in each set" (classic)
- [ ] **Interview drill:** "Find the top 3 most traded cards per month" + "Calculate month-over-month sales growth"

---

### Block 4: Subqueries & CTEs (Interview Favorites)

> "Rewrite this subquery as a JOIN" is asked constantly. Recursive CTEs are a senior signal.

- [ ] **4.1** Correlated vs non-correlated subqueries
- [ ] **4.2** Subqueries in SELECT, FROM, WHERE, HAVING
- [ ] **4.3** Rewriting subqueries as JOINs (interview classic)
- [ ] **4.4** CTEs — WITH clause for readability
- [ ] **4.5** Recursive CTEs — hierarchical data (card evolution chains)
  - Exercise: traverse a tree structure with recursive CTE
- [ ] **Interview drill:** "Find users who bought every card in a specific set" (relational division)

---

### Block 5: Indexing & Query Performance (Interview Must-Know)

> "Why is this query slow?" is asked in every senior interview. We run real EXPLAIN ANALYZE on your DB.

- [ ] **5.1** Index fundamentals
  - B-tree indexes — how they work internally, when they help
  - CREATE INDEX, composite indexes — column order matters
  - Covering indexes (INCLUDE clause in PostgreSQL)
  - Partial indexes — index only a subset of rows
  - Expression indexes (e.g., index on `LOWER(name)`)
- [ ] **5.2** EXPLAIN ANALYZE — reading query plans
  - Seq Scan vs Index Scan vs Index Only Scan vs Bitmap Scan
  - Understanding cost, rows, actual time
  - Spotting performance killers: Nested Loops on large tables, Seq Scans
- [ ] **5.3** Query optimization exercises
  - Rewrite slow queries and prove improvement with EXPLAIN
  - Index selection: which index helps which query?
  - The impact of `SELECT *` vs selecting specific columns
- [ ] **5.4** Common anti-patterns
  - Functions on indexed columns defeating indexes (`WHERE LOWER(name) = ...`)
  - Leading wildcard LIKE (`%search%`) — why indexes can't help
  - Implicit type casting breaking index usage
  - N+1 query problem — identify and fix
- [ ] **Interview drill:** "This query takes 30 seconds, make it fast" (given slow query + table structure)

---

### Block 6: Transactions & Concurrency (Interview Deep Dive)

> "What happens when two users buy the last card simultaneously?" We simulate race conditions.

- [ ] **6.1** ACID properties — explain each with real examples
- [ ] **6.2** Transaction isolation levels
  - READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE
  - Dirty reads, non-repeatable reads, phantom reads — define and demonstrate each
  - PostgreSQL's MVCC (Multi-Version Concurrency Control)
- [ ] **6.3** Locking
  - Row-level vs table-level locks
  - SELECT ... FOR UPDATE — pessimistic locking
  - Optimistic locking with version columns
  - Deadlocks — how they happen, how to prevent
- [ ] **6.4** Exercise: implement a "purchase card" transaction
  - Check inventory → decrement stock → create order — atomically
  - Handle race conditions
- [ ] **Interview drill:** "Two users add the last card to cart at the same time. Walk me through what happens."

---

### Block 7: Advanced DB Concepts + Interview Simulation (Senior/Architect Level)

> System design interview readiness. Combines advanced concepts with full timed simulations.

#### Advanced Concepts
- [ ] **7.1** Views & materialized views
  - When to use each, refresh strategies
  - Exercise: create a "card statistics dashboard" materialized view
- [ ] **7.2** Partitioning
  - Range, list, hash partitioning
  - When to partition, partition pruning
  - Exercise: partition the orders table by date
- [ ] **7.3** Database design patterns
  - Soft deletes (`deleted_at`) vs hard deletes
  - Audit trails / history tables
  - EAV (Entity-Attribute-Value) — when it's appropriate
  - Polymorphic associations — and why they're usually wrong
- [ ] **7.4** Scaling concepts (theory + discussion)
  - Vertical vs horizontal scaling
  - Read replicas
  - Sharding strategies and trade-offs
  - Connection pooling (PgBouncer)
  - CAP theorem in practice

#### Interview Simulations (Timed)
- [ ] **7.5** Schema design prompts (whiteboard-style)
  - "Design a database for a tournament bracket system"
  - "Design a database for a card collection tracker with trade history"
- [ ] **7.6** Query challenges (timed)
  - "Find consecutive days with sales above $X" (gaps and islands)
  - "Find cards that appear in every set released in 2024" (relational division)
- [ ] **7.7** Optimization scenarios
  - Given a slow query + EXPLAIN output, diagnose and fix
  - Index design for a given workload

---

### Block 8: LLMs, RAG & AI Engineering (Future)

> Deep understanding of LLM internals and RAG architecture — not just API calls.

- [ ] **8.1** LLM fundamentals
  - Transformer architecture — attention mechanism, tokenization
  - Embeddings — what they are, how they work, vector spaces
  - Temperature, top-k, top-p — what they actually control
  - Context windows, token limits, chunking strategies
- [ ] **8.2** RAG (Retrieval-Augmented Generation)
  - Architecture: embed → store → retrieve → augment → generate
  - Vector databases (pgvector, Pinecone, Weaviate)
  - Chunking strategies for documents
  - Similarity search (cosine, dot product, euclidean)
  - Exercise: build RAG over the card database — "ask questions about cards in natural language"
- [ ] **8.3** Advanced RAG patterns
  - Hybrid search (vector + keyword)
  - Re-ranking retrieved results
  - Multi-step retrieval / agentic RAG
  - Evaluation metrics (relevance, faithfulness, answer correctness)
- [ ] **8.4** Prompt engineering & fine-tuning concepts
  - System prompts, few-shot, chain-of-thought
  - When to fine-tune vs RAG vs prompt engineering
  - Guardrails and output validation
- [ ] **8.5** Exercise: Add AI features to the card shop
  - Natural language card search using embeddings + pgvector
  - "Recommend me a deck" using RAG over card rulings/meta
  - Card ruling Q&A chatbot

---

## Reference Notes

<details>
<summary>Query filtering patterns (research notes)</summary>

### Zod query schema

```javascript
const querySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).default(1),
  limit: z.string().regex(/^\d+$/).transform(Number).default(20),
  search: z.string().optional(),
  sort: z.string().optional(),
  order: z.enum(['asc', 'desc']).optional(),
});
```

### Validation middleware

```javascript
const validateQuery = (req, res, next) => {
  const result = querySchema.safeParse(req.query);
  if (!result.success) return res.status(400).json(result.error);
  req.query = result.data;
  next();
};
```

### Build query options from params

```javascript
function buildQueryOptions(query) {
  const { limit = 20, page = 1, search, sort = 'createdAt', order = 'desc' } = query;
  const skip = (page - 1) * limit;
  const filter = {};
  if (search) {
    filter.$text = { $search: search }; // or use ILIKE for postgres
  }
  return {
    filter,
    pagination: { limit, skip },
    sort: { [sort]: order === 'asc' ? 1 : -1 },
  };
}
```

### Service layer pattern

```javascript
async function listUsers({ filter, pagination, sort }) {
  const items = await User.find(filter).sort(sort).skip(pagination.skip).limit(pagination.limit);
  const total = await User.countDocuments(filter);
  return {
    items,
    pagination: { total, page: pagination.skip / pagination.limit + 1, pages: Math.ceil(total / pagination.limit) }
  };
}
```

### Consistent pagination response

```json
{
  "data": [ ... ],
  "pagination": { "offset": 40, "limit": 20, "total": 280 }
}
```

### Whitelist allowed filter params

```javascript
const ALLOWED_FILTERS = ['status', 'role', 'type'];
function parseFilters(query) {
  const filter = {};
  for (const key of ALLOWED_FILTERS) {
    if (query[key] !== undefined) filter[key] = query[key];
  }
  return filter;
}
```

### Default param limits

```javascript
const MAX_LIMIT = 100;
let limit = Math.min(Number(req.query.limit ?? 20), MAX_LIMIT);
```

</details>
