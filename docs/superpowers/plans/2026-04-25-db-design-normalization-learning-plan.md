# Database Design and Normalization Learning Plan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a focused, interview-ready database design and normalization study track inside the repository as durable docs and SQL practice assets.

**Architecture:** Keep the implementation docs-first. Use the existing `readme.md` as the project entry point, add a single learning-guide directory under `docs/learning/db-design-normalization/`, and add one SQL workbook under `scratchpad/sql/` for repeated schema and normalization drills. This preserves the current backend code while turning the repo into a structured study system.

**Tech Stack:** Markdown, SQL, PostgreSQL concepts, existing Git workflow

---

## File Structure

- Modify: `readme.md`
  - Add a short entry point that points readers to the new interview-ready learning track.
- Create: `docs/learning/db-design-normalization/README.md`
  - The main 6-week learning guide with scope, week-by-week focus, and the weekly study loop.
- Create: `docs/learning/db-design-normalization/interview-drills.md`
  - Timed schema-design and explanation prompts, plus a scoring rubric.
- Create: `scratchpad/sql/db-design-normalization-workbook.sql`
  - Practice prompts built around bad schemas and normalization exercises using the card-shop domain.

Because the repository does not currently expose automated doc tests, verification in this plan uses file existence checks, targeted `rg` searches, and `git diff --check` for formatting safety.

### Task 1: Add the learning-track entry point to the repository README

**Files:**
- Modify: `readme.md`

- [ ] **Step 1: Write the failing check**

Run:

```bash
rg -n "## Interview-Ready DB Design Track" readme.md
```

Expected: no matches

- [ ] **Step 2: Run the failing check**

Run:

```bash
rg -n "## Interview-Ready DB Design Track" readme.md
```

Expected: exit status 1 / no output

- [ ] **Step 3: Write the minimal implementation**

Update `readme.md` by inserting this section after the existing learning roadmap introduction:

```md
## Interview-Ready DB Design Track

If your current goal is **database design and normalization for interviews**, use the focused track in `docs/learning/db-design-normalization/README.md` before trying to cover every database topic in the roadmap.

This track is designed for learners who:

- already know basic SQL
- feel weak on schema design and normalization
- want a 3-5 hour/week path
- need to explain design tradeoffs clearly under interview pressure

Companion assets:

- `docs/learning/db-design-normalization/README.md` — 6-week study guide
- `docs/learning/db-design-normalization/interview-drills.md` — timed prompts and scoring rubric
- `scratchpad/sql/db-design-normalization-workbook.sql` — normalization and schema-design exercises
```

- [ ] **Step 4: Run the verification**

Run:

```bash
rg -n "## Interview-Ready DB Design Track|db-design-normalization" readme.md
```

Expected:

```text
<line>:## Interview-Ready DB Design Track
<line>:docs/learning/db-design-normalization/README.md
<line>:docs/learning/db-design-normalization/interview-drills.md
<line>:scratchpad/sql/db-design-normalization-workbook.sql
```

- [ ] **Step 5: Commit**

```bash
git add readme.md
git commit -m "docs: add db design learning track entrypoint"
```

### Task 2: Create the 6-week learning guide

**Files:**
- Create: `docs/learning/db-design-normalization/README.md`

- [ ] **Step 1: Write the failing check**

Run:

```bash
test ! -f docs/learning/db-design-normalization/README.md && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 2: Run the failing check**

Run:

```bash
test ! -f docs/learning/db-design-normalization/README.md && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 3: Write the minimal implementation**

Create `docs/learning/db-design-normalization/README.md` with this content:

```md
# Interview-Ready Database Design and Normalization Track

## Who this is for

Use this track if you:

- already know basic SQL
- struggle more with schema design than query syntax
- want to get stronger at normalization and data modeling
- can realistically study 3-5 hours per week

## Goal

By the end of this track, you should be able to:

1. turn a short business prompt into entities, relationships, and keys
2. explain 1NF, 2NF, 3NF, and BCNF using functional dependencies
3. convert an ERD into `CREATE TABLE` statements with constraints
4. justify normalization choices and denormalization tradeoffs in interview language

## How to use this guide each week

Every week follows the same loop:

1. Learn the concept briefly.
2. Start from a bad or flat schema.
3. Identify the dependency problem in words.
4. Draw the ERD.
5. Rewrite the schema.
6. Write SQL DDL.
7. Answer 2-3 interview questions out loud.

Do not skip the explanation step. Interview readiness comes from reasoning out loud, not just drawing tables.

## Week 1 — ER modeling and keys

Focus:

- entities vs attributes
- primary keys vs candidate keys
- one-to-one, one-to-many, many-to-many
- optional vs required relationships

Deliverable:

- model the card shop with `cards`, `sets`, `archetypes`, and `rarities`
- explain why each one is an entity instead of an attribute

## Week 2 — 1NF and 2NF

Focus:

- repeating groups
- atomic columns
- composite keys
- partial dependencies

Deliverable:

- take one flat `yugioh_flat` table and split it into a cleaner 1NF/2NF shape
- explain which dependency caused each split

## Week 3 — 3NF and BCNF

Focus:

- transitive dependencies
- determinant-based reasoning
- many-to-many design
- junction tables

Deliverable:

- model `cards_sets` and `cards_archetypes`
- explain why the design is in 3NF and whether BCNF changes anything

## Week 4 — Constraints and schema writing

Focus:

- `PRIMARY KEY`
- `FOREIGN KEY`
- `UNIQUE`
- `NOT NULL`
- `CHECK`
- referential actions

Deliverable:

- write `CREATE TABLE` statements for the normalized schema
- justify one `CASCADE`, one `RESTRICT`, and one `SET NULL` decision

## Week 5 — Query reasoning on top of your schema

Focus:

- joins across normalized tables
- grouping and aggregation
- `EXISTS`
- anti-joins

Deliverable:

- answer reporting questions against your normalized design
- explain whether any query pressure suggests denormalization

## Week 6 — Interview drills

Focus:

- redesigning bad schemas
- defending tradeoffs
- timed whiteboard-style answers

Deliverable:

- complete three timed prompts from `interview-drills.md`
- score yourself with the rubric

## Practice rules

- Use the Yu-Gi-Oh card shop domain first.
- Revisit the same domain more than once.
- Explain every normalization choice in words.
- If you get stuck, go back to dependencies before reading more theory.

## Core success criteria

You are improving if you can:

- identify the real entities quickly
- choose sensible keys
- spot normalization violations in flawed tables
- rewrite the schema cleanly
- explain the design without losing the thread
```

- [ ] **Step 4: Run the verification**

Run:

```bash
rg -n "Week 1|Week 6|Core success criteria|Yu-Gi-Oh card shop" docs/learning/db-design-normalization/README.md
```

Expected:

```text
<line>:## Week 1 — ER modeling and keys
<line>:## Week 6 — Interview drills
<line>:## Practice rules
<line>:- Use the Yu-Gi-Oh card shop domain first.
<line>:## Core success criteria
```

- [ ] **Step 5: Commit**

```bash
git add docs/learning/db-design-normalization/README.md
git commit -m "docs: add db design study guide"
```

### Task 3: Create the interview drill pack and scoring rubric

**Files:**
- Create: `docs/learning/db-design-normalization/interview-drills.md`

- [ ] **Step 1: Write the failing check**

Run:

```bash
test ! -f docs/learning/db-design-normalization/interview-drills.md && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 2: Run the failing check**

Run:

```bash
test ! -f docs/learning/db-design-normalization/interview-drills.md && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 3: Write the minimal implementation**

Create `docs/learning/db-design-normalization/interview-drills.md` with this content:

```md
# Database Design Interview Drills

## How to use this file

Set a timer for 10-15 minutes per prompt.

For each prompt:

1. list entities
2. list relationships and cardinality
3. choose keys
4. call out likely normalization risks
5. explain one tradeoff

## Prompt 1 — Card marketplace

Design a database for a marketplace where users can list cards for sale, buy cards from each other, leave seller ratings, and track order history.

You must decide:

- how listings differ from cards
- whether inventory belongs to users or listings
- how ratings relate to orders

## Prompt 2 — Collection tracker

Design a database for users who track owned cards, wishlisted cards, deck membership, and trade history.

You must decide:

- how to model ownership quantity
- how to handle the same card appearing in multiple decks
- how to keep trade history without losing current ownership state

## Prompt 3 — Tournament system

Design a database for tournaments, players, rounds, pairings, submitted decks, and match results.

You must decide:

- what belongs to a tournament vs a round
- how to model pairings
- how match results should reference players and rounds

## Prompt 4 — Bad schema rewrite

Start from this table and redesign it:

`orders(order_id, user_email, user_name, card_name, card_type, set_name, rarity_name, quantity, order_total, shipping_city, shipping_country)`

Explain:

- what violates 1NF, 2NF, 3NF, or BCNF
- which tables you would create
- which keys and constraints you would add

## Scoring rubric

Score each category from 1 to 5:

| Category | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Entity discovery | misses core entities | finds most entities | cleanly separates all main entities |
| Keys | weak or inconsistent keys | workable keys | strong keys with clear justification |
| Relationships | relationships unclear | mostly correct | clear cardinality and ownership |
| Normalization reasoning | definitions only | spots some issues | explains dependencies and splits clearly |
| Tradeoff explanation | vague | some rationale | clear denormalization and integrity tradeoffs |
| Communication | confusing answer | understandable | concise, structured, interview-ready |

## Pass condition

You are interview-ready for this level when you can consistently score:

- 4 or 5 on entity discovery
- 4 or 5 on keys
- 4 or 5 on relationships
- 4 or 5 on normalization reasoning
- at least 3 on tradeoff explanation
- 4 or 5 on communication
```

- [ ] **Step 4: Run the verification**

Run:

```bash
rg -n "Prompt 1|Prompt 4|Scoring rubric|Pass condition" docs/learning/db-design-normalization/interview-drills.md
```

Expected:

```text
<line>:## Prompt 1 — Card marketplace
<line>:## Prompt 4 — Bad schema rewrite
<line>:## Scoring rubric
<line>:## Pass condition
```

- [ ] **Step 5: Commit**

```bash
git add docs/learning/db-design-normalization/interview-drills.md
git commit -m "docs: add db design interview drills"
```

### Task 4: Create the SQL workbook for normalization practice

**Files:**
- Create: `scratchpad/sql/db-design-normalization-workbook.sql`

- [ ] **Step 1: Write the failing check**

Run:

```bash
test ! -f scratchpad/sql/db-design-normalization-workbook.sql && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 2: Run the failing check**

Run:

```bash
test ! -f scratchpad/sql/db-design-normalization-workbook.sql && echo "missing"
```

Expected:

```text
missing
```

- [ ] **Step 3: Write the minimal implementation**

Create `scratchpad/sql/db-design-normalization-workbook.sql` with this content:

```sql
-- Database Design and Normalization Workbook
-- Use this file as a repeatable practice ground for schema decomposition and DDL writing.

-- Exercise 1: Flat table analysis
-- Read the table, then write down the repeating groups, likely keys, and dependency problems.

CREATE TABLE yugioh_flat (
    card_name TEXT,
    card_type TEXT,
    attribute_name TEXT,
    archetype_name TEXT,
    set_name TEXT,
    rarity_name TEXT,
    atk INTEGER,
    def INTEGER,
    level INTEGER
);

-- Exercise 2: Normalize the design
-- Without running anything else yet, list the tables you would create from yugioh_flat.
-- Minimum target tables:
--   cards
--   card_types
--   attributes
--   archetypes
--   sets
--   rarities
--   cards_sets
--   cards_archetypes

-- Exercise 3: Constraint design
-- For each proposed table, decide:
--   primary key
--   foreign keys
--   unique constraints
--   not null columns
--   check constraints

-- Exercise 4: DDL draft
-- Write your CREATE TABLE statements below this section.

-- Example reporting questions to test the schema after you finish:
-- 1. Find all cards in a given archetype.
-- 2. Count cards per set.
-- 3. Find sets that contain more than 50 cards.
-- 4. Find cards that appear in more than one archetype.

-- Exercise 5: Interview explanation prompts
-- Answer these aloud after your DDL is done:
-- 1. Why isn't rarity stored directly on cards?
-- 2. Why is cards_sets a junction table?
-- 3. What dependency forced archetypes out of the flat table?
-- 4. Where would denormalization help, if at all?

-- Exercise 6: E-commerce extension
-- Extend the normalized schema with:
--   users
--   orders
--   order_items
--   inventory

-- After adding those tables, answer:
-- 1. What should happen to order_items if a card row is deleted?
-- 2. Should inventory reference cards, listings, or both?
-- 3. Which columns deserve UNIQUE constraints?
```

- [ ] **Step 4: Run the verification**

Run:

```bash
rg -n "Exercise 1|Exercise 6|cards_sets|order_items" scratchpad/sql/db-design-normalization-workbook.sql
```

Expected:

```text
<line>:-- Exercise 1: Flat table analysis
<line>:--   cards_sets
<line>:-- Exercise 6: E-commerce extension
<line>:--   order_items
```

- [ ] **Step 5: Commit**

```bash
git add scratchpad/sql/db-design-normalization-workbook.sql
git commit -m "docs: add db normalization workbook"
```

### Task 5: Final integration and consistency pass

**Files:**
- Modify: `readme.md`
- Create: `docs/learning/db-design-normalization/README.md`
- Create: `docs/learning/db-design-normalization/interview-drills.md`
- Create: `scratchpad/sql/db-design-normalization-workbook.sql`

- [ ] **Step 1: Write the failing check**

Run:

```bash
git diff --check
```

Expected: no output before final staging if all files are well-formed

- [ ] **Step 2: Run the failing check**

Run:

```bash
find docs/learning/db-design-normalization scratchpad/sql -maxdepth 2 -type f | sort
```

Expected:

```text
docs/learning/db-design-normalization/README.md
docs/learning/db-design-normalization/interview-drills.md
scratchpad/sql/db-design-normalization-workbook.sql
```

- [ ] **Step 3: Write the minimal implementation**

No new files are added in this step. Instead, review all four assets and make these consistency checks:

```text
1. The README entrypoint points to the exact new files.
2. The guide covers all six weeks from the approved spec.
3. The interview-drills file includes both prompts and a scoring rubric.
4. The SQL workbook uses the Yu-Gi-Oh card-shop domain and includes the e-commerce extension.
```

Apply any wording fixes needed so the files align exactly with the approved spec.

- [ ] **Step 4: Run the verification**

Run:

```bash
git diff --check && rg -n "Week 6|Scoring rubric|E-commerce extension|Interview-Ready DB Design Track" readme.md docs/learning/db-design-normalization/README.md docs/learning/db-design-normalization/interview-drills.md scratchpad/sql/db-design-normalization-workbook.sql
```

Expected:

```text
<line>:## Interview-Ready DB Design Track
<line>:## Week 6 — Interview drills
<line>:## Scoring rubric
<line>:-- Exercise 6: E-commerce extension
```

- [ ] **Step 5: Commit**

```bash
git add readme.md docs/learning/db-design-normalization/README.md docs/learning/db-design-normalization/interview-drills.md scratchpad/sql/db-design-normalization-workbook.sql
git commit -m "docs: add interview-ready db design learning track"
```
