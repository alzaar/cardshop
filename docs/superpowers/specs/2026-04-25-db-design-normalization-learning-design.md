# Database Design and Normalization Learning Design

## Problem

The project already contains a broad database learning roadmap, but it is too wide for the current goal: becoming interview-ready on database design and normalization with only 3-5 hours per week. The learning design needs to prioritize the topics that most directly improve schema design, normalization reasoning, and explanation under interview pressure.

## Goal

Create a focused 6-week, design-first learning path that helps the learner move from basic SQL familiarity to confident database design and normalization interview answers.

## Audience and Starting Point

- The learner already knows basic SQL.
- The learner's weak area is schema design and normalization.
- The learner wants interview-readiness more than broad database coverage.
- The learner can commit 3-5 hours per week.

## Recommended Approach

Use a **design-first interview track** instead of a SQL-first or project-first curriculum.

This approach is recommended because the learner's bottleneck is not query syntax. It is the ability to:

- identify entities, attributes, and relationships
- choose keys and constraints
- explain functional dependencies
- normalize a rough schema into well-structured tables
- justify tradeoffs, including selective denormalization

## Alternatives Considered

### 1. Design-first interview track (recommended)

Start with modeling, normalization, and constraints. Add query reasoning and performance only after the schema foundation is strong.

**Pros**

- Best fit for interview-style schema design questions
- Directly targets the learner's current weakness
- Builds explanation skills instead of memorized SQL patterns

**Cons**

- Less immediate breadth across all SQL topics
- Requires careful practice to avoid staying too theoretical

### 2. SQL-first track

Start with joins, aggregation, and subqueries, then return to design later.

**Pros**

- Familiar and easy to start
- Fast feedback from runnable queries

**Cons**

- Does not fix the core weakness in schema design
- Risks becoming a syntax course instead of a modeling course

### 3. Project-first track

Model one application deeply and learn concepts only when they appear.

**Pros**

- Practical and concrete
- Good for retention

**Cons**

- Can leave normalization gaps if the project does not force them
- Less efficient for interview prep on foundational concepts

## Learning Architecture

The design is organized into five learning components:

1. **Domain modeling**
   - Identify entities, attributes, relationships, and cardinality
   - Distinguish required vs optional data
   - Choose primary keys and candidate keys

2. **Normalization reasoning**
   - Practice 1NF, 2NF, 3NF, and BCNF
   - Identify repeating groups, partial dependencies, and transitive dependencies
   - Explain why a decomposition is correct

3. **Integrity design**
   - Translate business rules into PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT, and cascading behavior
   - Learn when referential actions should be RESTRICT, CASCADE, or SET NULL

4. **Schema translation**
   - Convert ERDs and business prompts into actual relational schemas
   - Model many-to-many relationships with junction tables
   - Produce clear `CREATE TABLE` statements from the design

5. **Interview explanation**
   - Defend design choices aloud
   - Compare normalized vs denormalized structures
   - Diagnose flawed schemas and improve them under time pressure

## Topic Order

The learning sequence should be:

1. Data modeling
2. Normalization
3. Integrity constraints
4. ERD-to-schema translation
5. Query reasoning on top of the designed schemas
6. Performance basics, especially indexes and denormalization tradeoffs
7. Transactions and concurrency after the core design track

This order mirrors common interviews: first design the schema, then justify normalization, then show how the schema supports querying and tradeoffs.

## Six-Week Core Track

### Week 1: ER modeling and keys

- entities vs attributes
- primary keys vs candidate keys
- one-to-one, one-to-many, many-to-many relationships
- optional vs required relationships

### Week 2: 1NF and 2NF

- repeating groups
- atomic values
- composite keys
- partial dependencies

### Week 3: 3NF and BCNF

- transitive dependencies
- determinant-based reasoning
- many-to-many modeling
- junction tables

### Week 4: Constraints and schema writing

- PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT
- referential actions
- translating an ERD into SQL DDL

### Week 5: Query reasoning on your own schemas

- joins across normalized tables
- grouping and aggregation
- subqueries and `EXISTS`
- validating whether the schema supports common reporting questions cleanly

### Week 6: Interview drills

- redesign a poor schema
- explain normalization level and dependency reasoning
- justify denormalization when appropriate
- answer timed schema design questions

## Weekly Learning Flow

Each week should follow the same structure:

1. **Concept session**  
   Learn the target idea concisely, with emphasis on reasoning rather than memorization.

2. **Redesign exercise**  
   Start from a bad or flat table and identify what is wrong.

3. **ERD and decomposition step**  
   Draw the entities and relationships before writing SQL.

4. **Schema-writing step**  
   Write `CREATE TABLE` statements with constraints that reflect the design.

5. **Interview explanation step**  
   Answer 2-3 short prompts aloud, such as:
   - Why is this in 3NF?
   - What dependency caused the split?
   - When would you denormalize this design?

## Data Flow Through the Learning System

The intended flow is:

1. Start with a business/domain description or a bad schema.
2. Extract entities, relationships, and dependencies.
3. Normalize the design into well-bounded tables.
4. Encode the design with keys and constraints.
5. Query the resulting schema to confirm it supports the intended use cases.
6. Explain and defend the design in interview language.

This flow prevents the common failure mode of jumping straight to SQL syntax without understanding the underlying model.

## Practice Domain

Use the Yu-Gi-Oh card shop domain as the main exercise ground because it already exists in the repository and supports repeated practice with:

- cards
- sets
- archetypes
- rarities
- inventory
- users
- orders

This keeps the learning concrete while still allowing multiple schema design variations.

## Error Handling and Course Corrections

The design should explicitly handle common learning failures:

- **If the learner memorizes forms without reasoning:** return to functional dependencies and explain each table split in words.
- **If the learner can normalize but not model:** spend more time on entity discovery and relationship cardinality.
- **If the learner designs tables but cannot defend them:** increase timed explanation drills.
- **If the learner gets stuck in theory:** force translation into ERDs and `CREATE TABLE` statements.
- **If the workload feels too heavy for the week:** reduce breadth, not repetition. Preserve the concept -> redesign -> schema -> explanation loop.

## Success Criteria

At the end of the core track, the learner should be able to:

- read a short business prompt and identify the main entities and relationships
- choose keys and justify them
- spot 1NF, 2NF, 3NF, and BCNF issues in a flawed schema
- normalize a flat or weak design into a clean relational structure
- express the design in SQL DDL with correct constraints
- explain tradeoffs between normalization and denormalization
- answer common interview prompts with clear reasoning instead of memorized definitions

## Out of Scope for the Core Track

These topics are valuable but should not be the focus of the first 6 weeks:

- advanced administration
- deep storage engine internals
- replication and distributed database design
- broad analytics topics unrelated to modeling
- LLM/RAG work

They can be added later after the learner is strong at schema design and normalization.

## Testing the Learning Design

The design is working if, by the end of the track, the learner can reliably do the following on a fresh prompt:

1. sketch the ERD
2. explain the dependencies
3. choose the tables and keys
4. justify the normalization level
5. write the schema
6. answer follow-up interview questions without losing the thread
