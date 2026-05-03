## Block 4: API and Service Design

### Core Topics

- REST resource modeling
- idempotency for write endpoints
- pagination, filtering, and sorting
- error contracts and status codes
- validation and DTO boundaries
- versioning and backward compatibility
- sync vs async endpoints

### Resources

- Microsoft REST API Guidelines: https://github.com/microsoft/api-guidelines
- Stripe - Idempotent Requests: https://docs.stripe.com/api/idempotent_requests
- RFC 9110 HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110

### Prompts

- What makes a POST endpoint safe to retry?
- Offset vs cursor pagination: when do you choose each?
- What makes an error response useful to both clients and operators?
- When should an endpoint return `202 Accepted`?
- How do you evolve an API without breaking existing clients?

### Exercises

1. Design `GET /cards`, `GET /inventory`, `POST /orders`, and `POST /payments/:orderId/confirm`.
2. Define request validation for card search filters.
3. Add cursor pagination to `GET /orders`.
4. Design an idempotency strategy for order creation.
5. Write a JSON error shape that supports debugging and client handling.

### TypeScript Drill

Using Express and TypeScript, sketch:

- route shape
- validation middleware
- service boundary
- repository call pattern
- error translation layer

Explain where transaction control should live and why.
