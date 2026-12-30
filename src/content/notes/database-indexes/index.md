---
title: How a database index finds a row
summary: Trace a B-tree lookup and check the query plan in PostgreSQL.
updated: 2026-03-02
topics: [databases]
draft: false
---

Suppose an orders table contains a million purchases. To find the latest ten for one customer, PostgreSQL can use an index ordered first by customer and then by time.

```sql
CREATE INDEX orders_by_customer
ON orders (customer_id, created_at DESC);

EXPLAIN (ANALYZE, BUFFERS)
SELECT id, created_at FROM orders
WHERE customer_id = 42
ORDER BY created_at DESC
LIMIT 10;
```

## Finding the starting point

A B-tree stores boundaries in its upper pages. PostgreSQL follows the branch covering customer 42 until it reaches a leaf page. Entries for that customer are adjacent, newest first. The database can stop after finding ten visible rows.

## Reading the plan

Look for a Limit above an Index Scan using orders_by_customer. Compare shared buffer hits and reads before and after adding the index. Run the query twice to see how warm buffers affect the timing.

On a tiny table a sequential scan can be cheaper. An index also takes disk space and adds work on inserts, so measure with a representative dataset before keeping it.
