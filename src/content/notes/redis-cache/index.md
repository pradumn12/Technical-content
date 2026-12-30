---
title: Cache-aside with Redis
summary: Follow two requests for the same key and see where stale reads creep in.
updated: 2026-03-16
topics: [caching, databases]
draft: false
---

The application checks Redis before querying the database. On a miss, it saves the result in Redis so the next request can skip the database round trip.

## Two reads, one query

```mermaid Redis misses on the first lookup and returns the saved value on the second.
sequenceDiagram
    participant App
    participant Redis
    participant Database
    App->>Redis: GET book:42
    Redis-->>App: Miss
    App->>Database: Fetch book 42
    Database-->>App: Book
    App->>Redis: SET book:42 with expiry
    App->>Redis: GET book:42
    Redis-->>App: Book
```

Only the first request reaches the database. Try the cache part in a disposable Redis instance.

```sh
redis-cli GET book:42
redis-cli SET book:42 "Dune" EX 60
redis-cli GET book:42
```

## Why an expiry matters

If the title changes in the database ten seconds after the SET, the old title can still appear for another fifty seconds. Reading the key does not reset this timer.

## When a write races a read

Deleting the key after a database update usually helps. But imagine a reader fetched the old title just before the update and fills the cache just after the deletion. The old value is back. Keep an expiry even when invalidating on writes.

## When to bypass the cache

For a confirmation screen that must reflect a just-completed edit, use the committed write result or read directly from the primary database. A faster stale answer would confuse the person who made the change.
