---
title: Every receipt must match a record
description: 'I load-tested a tax filing service, and then checked every receipt it issued against the database.'
date: '2026-12-21'
---

Load tests commonly measure response times, throughput, and error rates. A service that accepts tax returns has a worse failure than a slow response: telling someone that it received a return it never saved.

[Filing Season Performance Lab](https://github.com/evwalt/filing-season-perf-lab) models a filing service in the April rush, at 120 requests per second. After each run, a separate script takes every receipt the service issued and looks for the matching row in the database, comparing the ID, tax year, amount, and status.

At peak, response times stayed under 9 milliseconds for 95% of requests, and all 1,890 receipts matched.

## Beyond the modeled peak

At 960 requests per second, eight times the modeled peak, the service started to struggle. SQLite reported lock timeouts, because its default journaling mode makes readers and writers wait for each other.

I switched it to write-ahead logging, which lets reads continue during a write but still allows only one writer at a time. I ran the same 25-second test both ways:

| Measure                         | Default journal | Write-ahead log |
| ------------------------------- | --------------- | --------------- |
| 95% of requests finished within | 520 ms          | 242 ms          |
| Requests completed per second   | 775             | 916             |
| Lock timeouts                   | 29              | 1               |
| Receipts that matched           | 6,894 of 6,894  | 8,042 of 8,042  |

The last row matters most to me. Even under overload, every receipt the service issued matched a saved record. When a save failed, it returned an error with a hint to retry, so the caller knew to try again. A false receipt would have left a taxpayer believing they had filed.

## What the fix left unsolved

Write-ahead logging cut the 95th-percentile response time from 520 ms to 242 ms, but the service still missed its targets at 960 requests per second. The load generator also shared a laptop with the service, so this test measures their combined limit.

The results show that the service handles the modeled peak under these conditions. Setting a capacity limit will take another round, with the load generator on its own machine.
