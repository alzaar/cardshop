## Block 10: System Design Drills

### Core Topics

- requirement clarification
- traffic and capacity assumptions
- bottleneck identification
- storage and compute trade-offs
- API design and failure handling
- operational readiness after launch

### Resources

- ByteByteGo newsletter: https://blog.bytebytego.com/
- High Scalability: http://highscalability.com/
- System Design Primer: https://github.com/donnemartin/system-design-primer

### Drill Format

For each design:

1. Clarify requirements and scale.
2. Define the core API and data model.
3. Choose sync vs async boundaries.
4. Identify bottlenecks and failure modes.
5. Explain observability, rollout, and operational concerns.

### Exercises

1. Design a card marketplace search service.
2. Design a checkout service with inventory reservation.
3. Design a pricing ingest pipeline from multiple external sources.
4. Design a reporting dashboard with near-real-time revenue metrics.
5. Design a notification system for price drops and restocks.

### Senior Push Questions

- What fails first at 10x traffic?
- Which assumptions are most dangerous?
- What would you simplify if the team has only four engineers?
- What would you instrument before launch?
- Which trade-off did you make intentionally?
