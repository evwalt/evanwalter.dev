---
title: Two false positives my unit tests missed
description: 'My Postgres security scanner passed every test and still flagged correct policies as vulnerable. Running it against a real database showed why.'
date: '2026-12-21'
---

[RLS Guard](https://github.com/evwalt/rls-guard) reads the Row-Level Security policies in a Postgres database and flags the ones that leave data open. All nine of its unit tests passed, yet it flagged a policy that correctly limited people to their own records.

I found out by giving it a real database. I created seven tables in a disposable Postgres cluster, wrote down which ones were actually vulnerable, and ran the scanner's own query against them. Two bugs surfaced.

## Null meant "does not apply"

Postgres lists a policy's conditions in two columns: `qual` decides which existing rows a user can reach, and `with_check` limits what they can insert or update. A policy that covers only `SELECT`, the command for reading rows, has no write condition, so `with_check` is null.

My code read null as "unrestricted." As a result, the scanner flagged this policy, which correctly limits people to reading their own records:

```sql
create policy "profiles_owner_only" on public.profiles
  for select to authenticated
  using (user_id = auth.uid());
```

The fix was to check which columns apply to each command before judging what they contain.

## A restriction looked like a grant

Postgres policies are permissive by default: each one grants access. A `RESTRICTIVE` policy can only narrow what the permissive ones already allow. `USING (true)` in a permissive policy grants access to every row for that role and command, while the same condition in a restrictive policy adds no restriction at all.

My code never looked at the policy's type, so it reported a harmless line as a serious hole.

## Why the tests agreed with the bug

The test cases and their expected results carried the same assumptions about Postgres as the code. Where an assumption was wrong, both were wrong together, and the tests passed.

That matters more now that coding agents can write the implementation and its tests in one sitting. Passing tests may show only that the two agree with each other. I need a reference that neither one produced, such as a real database or a published result.

False positives also wear down trust in a security scanner. If it keeps flagging correct policies, people may start to overlook the findings that are real.

Both bugs now have regression tests, and the captured output from the real database is in the [repository](https://github.com/evwalt/rls-guard/tree/main/verification) along with the schema that produced it.
