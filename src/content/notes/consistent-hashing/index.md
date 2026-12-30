---
title: Consistent hashing, one key at a time
summary: What happens to existing keys when a fourth server joins a cluster?
updated: 2026-03-09
topics: [distributed-systems, caching]
draft: false
---

With a simple modulo rule, changing the server count can move most keys. For example, a hash of 14 maps to server 2 under both modulo 3 and modulo 4, but 15 moves from server 0 to server 3.

## Walk clockwise

Imagine a clock numbered 0 to 99. Put servers A, B and C at 10, 45 and 80. Starting at a key’s hash, walk clockwise to the first server, wrapping around at 100.

![A ring with A at 10, new server D at 30, B at 45 and C at 80](./ring.svg)

The highlighted arc moves from B to D when D joins at 30.

| Key hash | Before | After |
| --- | --- | --- |
| 22 | B | D |
| 38 | B | B |
| 92 | A | A |

Only hashes greater than 10 and up to 30 change owners. If these servers hold [cached values](/notes/redis-cache/), those keys may need to warm up again.

## Uneven load

A single position per server can produce very unequal arcs. Assigning each server many positions spreads its share around the ring. A single extremely popular key can still overload its owner.
