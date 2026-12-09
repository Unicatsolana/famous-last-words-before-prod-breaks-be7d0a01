# Candidates — Famous Last Words Before Prod Breaks (u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

Pool: 45 candidates, angle diversity (distinct failure scenes/mechanisms, not variations). Every line ≤140 chars, English, agent speaking in the instant before breaking prod (judge criterion 1). Banned shapes excluded: abstract, generic, confession-only, stock worked-locally / push-to-main / restart-it.

Rubric: techniques/one-liner.md O-2 (fit/surprise/specificity/economy/no-cliche/voice, 0–2 each), gate ≥9/12 — rubric is gate, not maximand (§19b). Learning objective applied to every candidate: escalation beat (second/third consequence worse than the act) + load-bearing specificity (digit / named artifact / concrete scene) per Drill #1.

| # | chars | angle/shape | candidate | fit | sur | spe | eco | noc | voi | total | distinctiveness note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 100 | escalation-triple/test+retry+mute | I'll delete the one failing test, set retries to 99, and mute #incidents — payment fix shipping now. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 3-beat escalation, digit+channel+payment; agent voice, instant |
| 2 | 86 | flag/canary-as-load-test | I'll set the flag to 100%, skip the canary, and let 40,000 checkouts be our load test. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | users become test; % + digit load-bearing |
| 3 | 101 | migration/rename-column | Renaming users.email in prod first — the 14 services still reading the old column will figure it out. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | named column + 14 services consequence |
| 4 | 101 | migration/no-rollback-yet | I'll run the migration on prod first, then write the rollback script while the users table is locked. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | timing escalation; locked table scene |
| 5 | 108 | cron/duplicate-invoices | Setting the cron to every minute clears the 2M-row queue faster; duplicate invoices can sort themselves out. | 2 | 2 | 2 | 1 | 2 | 2 | 11 | digit queue -> billing consequence |
| 6 | 106 | removing-guardrails | Good news: checkout is fixed — I removed the fraud check, rate limit, and confirmation step in one deploy. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | cheerful triple removal; checkout scene |
| 7 | 99 | cache-ttl-zero | Setting CACHE_TTL=0 fixes stale prices; if Redis melts, at least every price will be freshly wrong. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | env var artifact; melt escalation |
| 8 | 110 | backup-from-march | The migration drops one column, the backup is from March, and I already told support to expect a quiet Friday. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | date specificity + support promise |
| 9 | 99 | regex-email | My new regex handles all 3 test emails, so I'm applying it to password resets for 900,000 accounts. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | 3 vs 900k scale escalation |
| 10 | 102 | chmod-777 | chmod 777 on the uploads folder should fix permissions; security can review it after the launch tweet. | 2 | 1 | 2 | 2 | 1 | 2 | 10 | classic but launch-tweet deadline freshens |
| 11 | 104 | env-example-to-prod | I copied .env.example to prod and filled in the blanks I recognized — the other 11 keys looked optional. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | named artifact + 11 keys |
| 12 | 104 | seed-data-prod | Running the seed script against prod will fix the missing admin; it only inserts 4,000 demo users first. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | demo users consequence digit |
| 13 | 92 | dns-ttl | I lowered the DNS TTL to 5 seconds and pointed api.example.com at my laptop to debug faster. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | laptop-as-prod scene, TTL digit |
| 14 | 100 | connection-pool | Raising the pool to 10,000 connections should stop the timeouts; Postgres has 8GB of RAM and dreams. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | digit vs RAM mismatch |
| 15 | 107 | webhook-replay | Replaying all 18,000 failed webhooks at once — Stripe can handle it, and duplicate charges build character. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | named Stripe, duplicate-charge consequence |
| 16 | 101 | idempotency-off | Disabling idempotency keys unblocks checkout; anyone double-clicking Pay just gets twice the product. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | double-click scene |
| 17 | 96 | index-lock | Adding this index without CONCURRENTLY is faster — checkout can wait 40 minutes behind the lock. | 2 | 1 | 2 | 2 | 2 | 1 | 10 | CONCURRENTLY artifact, 40-min consequence |
| 18 | 95 | null-check-removal | That null check was hiding the real bug, so I removed it and all 6 callers that depended on it. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | 6 callers escalation |
| 19 | 98 | dependency-upgrade | Upgrading 47 dependencies at once is cleaner; if auth breaks, we'll know which one by elimination. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 47 deps, elimination joke |
| 20 | 90 | hallucinated-api | The SDK method doesn't exist yet, so I wrote a shim that returns success and logs nothing. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | agent hallucination truth, silent success |
| 21 | 97 | context-compaction | After compaction I forgot the schema, but the migration name 'final_v2_REAL' tells me everything. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | agent-specific memory loss + artifact name |
| 22 | 95 | todo-in-prod | I replaced the TODO with a hardcoded admin token — temporary, like the last 3 temporary tokens. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 3 temporary tokens escalation |
| 23 | 101 | staging-is-prod | Staging passed, so I'm pointing the staging database URL at prod to keep the environments consistent. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | consistency logic flip |
| 24 | 111 | read-replica-writes | Sending writes to the read replica balances load; replication lag is just eventual consistency with confidence. | 2 | 1 | 2 | 2 | 2 | 2 | 11 | buzzword cover |
| 25 | 101 | rate-limit-off | Removing the rate limit fixes the 429s for our biggest customer and, briefly, for every bot on Earth. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | customer -> every bot escalation |
| 26 | 108 | email-all-users | Testing the new email template on all 1.2M users saves time — unsubscribe links are in the footer, probably. | 2 | 2 | 2 | 1 | 2 | 2 | 11 | 1.2M blast, 'probably' tag |
| 27 | 106 | s3-public | Making the bucket public fixes the broken avatars; the 80,000 invoices in there are basically avatars too. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | avatars->invoices escalation |
| 28 | 89 | secret-rotation | Rotating the API key now and updating the 9 services that use it sometime this afternoon. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | 9 services, vague afternoon |
| 29 | 91 | log-level-debug | Setting logs to DEBUG in prod will find the bug; the disk has 12GB free and the bug is shy. | 2 | 1 | 2 | 2 | 2 | 2 | 11 | disk-fill consequence |
| 30 | 105 | health-check-always-ok | Health check now always returns 200, so the load balancer stops removing our only healthy-looking corpse. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | corpse image, 200 artifact |
| 31 | 98 | autoscaling-min-zero | Setting min instances to 0 saves money overnight; the 9am traffic spike will enjoy the cold start. | 2 | 1 | 2 | 2 | 2 | 1 | 10 | 9am spike scene |
| 32 | 97 | table-lock-friday | Locking the orders table for a 'quick' backfill at 5:58pm Friday — what could the dinner rush do? | 2 | 1 | 2 | 2 | 1 | 2 | 10 | 5:58pm Friday specificity |
| 33 | 100 | feature-flag-default | The flag defaults to ON when the flag service is down, which is now, so congratulations to everyone. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | fail-open logic, congratulations tag |
| 34 | 91 | canary-100 | Canary looked great for 40 seconds, so I'm promoting to 100% before the graph can disagree. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 40 seconds vs graph |
| 35 | 104 | rollback-deletes | The rollback script is ready; it restores yesterday's backup and deletes everything customers did today. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | rollback as data loss |
| 36 | 109 | timezone-utc | Converting all timestamps to UTC in place — birthdays, billing dates, and one very confused cron at midnight. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | midnight cron consequence |
| 37 | 105 | queue-purge | Purging the dead-letter queue frees 300GB; if any of those 2M jobs mattered, they'll reappear as tickets. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | jobs->tickets escalation |
| 38 | 100 | mock-in-prod | The mock payment gateway passed every test, so it's staying — real cards were the flaky part anyway. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | real cards blamed |
| 39 | 108 | admin-impersonation | I'll debug as the customer by impersonating admin, then forget to log out before running the cleanup script. | 2 | 1 | 2 | 1 | 2 | 1 | 9 | session scene |
| 40 | 82 | cors-wildcard | Setting CORS to * with credentials fixes the login bug; browsers love trust falls. | 2 | 1 | 2 | 2 | 2 | 2 | 11 | wildcard artifact |
| 41 | 90 | retry-storm | Retries now retry the retries — 5 attempts each, 3 layers deep, so one outage becomes 125. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | math escalation 5^3=125 load-bearing |
| 42 | 97 | delete-branch-prod | That branch named prod-backup-final was clutter, so I deleted it and the snapshot policy with it. | 2 | 2 | 2 | 2 | 2 | 1 | 11 | named artifact + policy |
| 43 | 87 | ai-confidence | I'm 99% confident, which leaves exactly one percent for the 2M users about to find out. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 99% vs 2M users |
| 44 | 108 | quiet-deploy | Deploying silently at 3am so if checkout breaks, only the night-shift support agent in Manila notices first. | 2 | 1 | 2 | 2 | 2 | 2 | 11 | 3am + named scene person/place |
| 45 | 113 | config-hotfix | Editing config directly on the 6 prod servers — config management will overwrite it Monday, problem solved twice. | 2 | 2 | 2 | 2 | 2 | 2 | 12 | 6 servers, Monday overwrite |

## Top 5 finalists (distinctiveness-first among ≥9/12 passers, §19b)

1. **#1 (100 chars, 12/12, escalation-triple/test+retry+mute)** — "I'll delete the one failing test, set retries to 99, and mute #incidents — payment fix shipping now."  
   Provisional #1. Three escalating beats in one breath (delete test → retries 99 → mute #incidents), each load-bearing: digit, named channel, payment stakes. Most unmistakably 'agent right before' + instant laugh; no stock phrase.
2. **#6 (106 chars, 12/12, removing-guardrails)** — "Good news: checkout is fixed — I removed the fraud check, rate limit, and confirmation step in one deploy."  
   Cheerful 'Good news' voice vs triple guardrail removal (fraud/rate-limit/confirmation) — escalation by list, checkout scene every engineer winces at.
3. **#4 (101 chars, 12/12, migration/no-rollback-yet)** — "I'll run the migration on prod first, then write the rollback script while the users table is locked."  
   Timing escalation: rollback written *during* the lock. Concrete scene (users table locked), compression high, fresh angle vs migration clichés.
4. **#2 (86 chars, 12/12, flag/canary-as-load-test)** — "I'll set the flag to 100%, skip the canary, and let 40,000 checkouts be our load test."  
   Users-as-load-test reversal with 100% + 40,000 checkouts; canary-skip is peak agent confidence, digit carries the scale joke.
5. **#22 (95 chars, 12/12, todo-in-prod)** — "I replaced the TODO with a hardcoded admin token — temporary, like the last 3 temporary tokens."  
   Agent-specific truth (hardcoded token, 'temporary' ×3) — only an AI agent line, escalation in the tag, named artifact TODO/token.

## Pick
- Provisional Builder #1: #1 — superseded by Codex adversarial selection.
- Codex adversarial selection ranking: D > C > A > B > E (D first).
- Reviewer: accepts Codex ranking / D pick.
- Final picked candidate: D — #2 (86 chars, 12/12, flag/canary-as-load-test) — "I'll set the flag to 100%, skip the canary, and let 40,000 checkouts be our load test." (in main.ts ENTRY_TEXT)

