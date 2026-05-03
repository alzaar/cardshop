## Block 8: Security and Authorization

### Core Topics

- authentication vs authorization
- RBAC and permission checks
- password hashing and secrets management
- injection defense and parameterized queries
- SSRF, mass assignment, broken access control
- least-privilege database access
- PII handling and auditability

### Resources

- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP API Security Top 10: https://owasp.org/www-project-api-security/
- PostgreSQL Docs - Privileges: https://www.postgresql.org/docs/current/ddl-priv.html

### Prompts

- Why is broken access control so common?
- Where should authorization decisions live?
- How do you reduce SSRF risk for internal-only requests?
- When should analysts get views instead of base-table access?

### Exercises

1. Design roles for customer, support, analyst, and admin users.
2. Write a permissions matrix for orders, refunds, and inventory updates.
3. Harden a `PATCH /users/:id` endpoint against mass assignment.
4. Define where secrets should live.
5. Design an audit trail for order status changes.

### Practical Drill

Support agents can query any user's order history by changing the ID in the URL.

Explain:

- the problem class
- the immediate containment step
- the permanent fix
- the logs you would review
- the tests you would add
