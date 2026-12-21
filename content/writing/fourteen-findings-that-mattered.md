---
title: From 1,381 findings to 14 urgent fixes
description: 'How I ranked vulnerability findings by known exploitation, exposure, and available fixes, and confirmed each fix with a second scan.'
date: '2026-12-21'
---

I pointed a scanner at two Debian images, a Python dependency list, and one host. It returned 1,381 findings, 437 of them rated high or critical. The scan told me what was vulnerable. I still had to decide what to fix first.

[Vulnerability Triage Lab](https://github.com/evwalt/vuln-triage-lab) narrowed the list to 14 that needed fixing right away. Here is how it chose.

## Start with what attackers are using

A severity score describes how bad a flaw could be, without saying whether anyone has exploited it. The Cybersecurity and Infrastructure Security Agency (CISA) keeps a catalog of vulnerabilities known to have been exploited. The pipeline checks that catalog first, so a medium-severity flaw on the list outranks a critical one that isn't.

The pipeline also considers whether the asset is exposed and whether a fix exists. A finding reaches the top tier if it is on the CISA list, if it is critical, fixable, and on an exposed asset, or if it is an unapproved service sending data in the clear.

The 14 included a flaw from the CISA list in glibc, a core Linux library, on both images, and an unapproved HTTP server sending data unencrypted.

## Something with no fix still needs a decision

Most of the findings had no patch available, and reporting them again every week does little to reduce the risk. Unless one is on the CISA list, it moves to a lower tier. The serious ones there call for a compensating control, which reduces the risk another way, or for an exception with a named approver and an expiry date.

I use Claude to draft the risk summary and suggest a control. Each draft must match a defined structure and pass a second validation before the pipeline stores it. In one run, 8 drafts passed and 6 were rejected for exceeding length limits. The accepted drafts still go to an analyst for review, and only a person can approve an exception.

## Confirm the fix with another scan

The pipeline marks a finding fixed only when a later scan of the same asset no longer sees it. Upgrading the base images from Debian 11 to 12 and updating the Python packages closed 798 findings. Together with shutting down the HTTP server, that cleared all 14 at the top.

The second scan still listed 653 open findings, including some that came in with the new versions. Most were waiting on fixes from Debian. The report shows that number next to the 14, so that anyone reading it can see both what was fixed and what remains.
