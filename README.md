# Verdict for Jira

Verdict makes one call on a Jira issue: **Duplicate**, **Ready to Build**, **Blocked** or **Risky**. Every reason is cited to a real object, every citation is checked in code before anything is posted, and every verdict ends with a signed receipt the team can verify.

Built on Atlassian Forge for Codegeist 2026 (Apps for Software Teams). The model is called over Forge's declared egress, with no Forge LLM calls and no Forge LLM bill; receipts live in Forge storage.

## Why we built it

We kept hitting the same problem in Jira. Triage was a glance at the ticket on its own, and it kept costing us:

- **The same work was already in our backlog, in different words.** It got built twice, and we found out in code review.
- **The blocker was two links away.** The ticket looked ready, but it was waiting on a service that was waiting on something else.
- **Tickets went against decisions we had already made**, written on Confluence pages nobody opened again.
- **Asking an assistant did not fix it.** It sounded just as sure when it was wrong, and gave us nothing we could check.

So we built the tool we wanted: one call per issue, every reason cited to something real, every citation checked, every verdict signed.

## What Verdict does

1. **Reads the context**:
   - the issue itself;
   - its links, and the blockers behind its blockers (two deep);
   - the Confluence pages it links to or mentions;
   - linked pull requests, from the Teamwork Graph;
   - the most similar issues in the project.
2. **Checks the facts in code first (the evidence floor).** An open blocker, an explicit duplicate link, a reverted precedent and missing acceptance criteria are computed in code, before the model is involved. The floor decides which calls are allowed. The model can add judgement, such as a decision page that contradicts the issue or a duplicate worded differently, but it can never call an issue Ready while a blocker is open.
3. **Asks the model for one call**, as a structured function call with cited evidence.
4. **Runs the citation check.** Each citation must resolve to an object Verdict actually read and can open now, and what it asserts about that object must be true (open, done, blocker, duplicate, reverted, decision). Any issue key the wording mentions must be one Verdict read. A proposal that fails gets one retry with the failures fed back. If it still fails, the posted call is Risky, with the reason stated.
5. **Signs a receipt and posts the comment.**
   - The verdict body is hashed (SHA-256 over canonical JSON) and signed with Ed25519.
   - The comment shows the verdict, the evidence, what would change the call, and the receipt.
   - When a person accepts or rejects the call, that is signed as a separate record bound to the verdict's hash, so recording the outcome never breaks the verdict's signature.
   - Every receipt carries the hash of the project's previous one, so the **Verdict Log** is a hash chain: removing or reordering an entry is detectable.

## Where it runs

- **Rovo chat:** ask the Verdict agent "Give this issue a verdict". The agent calls two actions: one gathers the checked context, the other submits its proposal through the citation check.
- **Issue panel:** press Run Verdict. The panel shows the evidence as routes from the issue to what it cites, plus the receipt, its live verification, and Accept and Reject.
- **Label trigger:** add the label `verdict` to an issue.
- **Verdict Log:** a project page with every receipt, the chain check, calls by kind, and how often people agreed.

Assigning an issue to a Forge Rovo agent is not documented, so Verdict does not depend on assignment.

## Evaluation

40 seeded issues with known answers. They include hard cases on purpose:

- duplicates worded with almost no words in common;
- blocker chains two deep;
- decision pages that contradict the issue;
- a reverted precedent;
- a partial overlap that must be Risky, not Duplicate;
- Ready issues whose blockers are already done.

All runs went through the deployed app on a Jira Cloud site (`eval/results.json`):

| Run | Correct | Duplicate | Ready | Blocked | Risky |
|---|---|---|---|---|---|
| The model, full context | **34/40** | 5/10 | 9/10 | 10/10 | 10/10 |
| Rules only, full context | 26/40 | 0/10 | 9/10 | 10/10 | 7/10 |
| The model, issue text alone | 15/40 | 0/10 | 10/10 | 0/10 | 5/10 |

- With full context, all 44 of the model's citations resolved, and it never called a false duplicate (5 of 5 duplicate calls were right).
- The previous run, on an earlier model, scored the same 34, 15 and 26; one before that scored 35, 16 and 26. Expect about one issue of difference between runs.
- The gap between full context and the issue text alone is what the context is worth.
- Duplicates worded very differently remain the hardest case. There the model chose Risky rather than force a Duplicate call.
- The evaluation set and the similarity thresholds were made by the same team, so the rules-only row is a best case for rules.

Offline, the rules baseline runs without Atlassian: `npm run eval`.

## Install

**[Install Verdict for Jira](https://developer.atlassian.com/console/install/045cc2f3-2cac-4824-948d-51e39d466311?signature=AYABeCix1UQ%2Ft5em7aetSpVCbTQAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBqaJJeu89wYe3Fh7XuelO%2BQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDFsoxCWFkQCdoiLI9gIBEIA7SsrAH%2FrEqYBIbZRHv2DAnmWm5TGiatJFg823Ycp%2FbUBe70TiDPYUpnMIdHs4X2WD99bkNXCHImAiHrcAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgH09qUWk%2B2CIta5uSuzsJfnAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMZ5RY27aYXEQuoSqmAgEQgDvlTYgAsRsauuVStsI%2FNv76%2BGWEHV%2FZ3DsT06hGNeBAoMBr7jYVLjOr1jrqrJj%2FkG41E0O2g6HQWQbxkwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAbd37tXF7sJRX17Oi6UdF%2FoAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAywuZyBconyg7Ddwd8CARCAO6HK2BSt2K7EuBzK1DyrisNf2GAVVI%2FcnQDcpS6x9o43%2Bg%2FH1nyE7uA4mlXmgcer9opb%2FmWByelb3t7XAgAAAAAMAAAQAAAAAAAAAAAAAAAAABRgnU8qvktRL26mMBbTMa3%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIqtIW8jY9PJv1Q4HzxtU84HkeJ8Y%2BBeVMFNIgQkZQPubB5b%2FSqoyq%2B9KSDXlGEzVPdv7S4CkQ7k0jZmmH4lqMn%2FgM%3D&product=jira)**

Then **[Install It in Confluence](https://developer.atlassian.com/console/install/045cc2f3-2cac-4824-948d-51e39d466311?signature=AYABeCix1UQ%2Ft5em7aetSpVCbTQAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBqaJJeu89wYe3Fh7XuelO%2BQAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDFsoxCWFkQCdoiLI9gIBEIA7SsrAH%2FrEqYBIbZRHv2DAnmWm5TGiatJFg823Ycp%2FbUBe70TiDPYUpnMIdHs4X2WD99bkNXCHImAiHrcAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgH09qUWk%2B2CIta5uSuzsJfnAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMZ5RY27aYXEQuoSqmAgEQgDvlTYgAsRsauuVStsI%2FNv76%2BGWEHV%2FZ3DsT06hGNeBAoMBr7jYVLjOr1jrqrJj%2FkG41E0O2g6HQWQbxkwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAbd37tXF7sJRX17Oi6UdF%2FoAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAywuZyBconyg7Ddwd8CARCAO6HK2BSt2K7EuBzK1DyrisNf2GAVVI%2FcnQDcpS6x9o43%2Bg%2FH1nyE7uA4mlXmgcer9opb%2FmWByelb3t7XAgAAAAAMAAAQAAAAAAAAAAAAAAAAABRgnU8qvktRL26mMBbTMa3%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIqtIW8jY9PJv1Q4HzxtU84HkeJ8Y%2BBeVMFNIgQkZQPubB5b%2FSqoyq%2B9KSDXlGEzVPdv7S4CkQ7k0jZmmH4lqMn%2FgM%3D&product=confluence)** on the same site, so Verdict can read and cite your decision pages. Rovo is needed for the chat agent.

## Develop

```bash
npm install
npm run check                       # typecheck, 20 tests, UI build
npm run preview                     # the panel and log with a local stand-in for Forge
node scripts/production-manifest.mjs  # production app without the development-only admin trigger
```

- `src/core/` is the platform-independent engine: the evidence floor, similarity, the citation check, receipts, the comment, and the prompt.
- `src/forge/` is the Forge layer: Jira and Confluence context, the Teamwork Graph, the model, storage and the queue.
- `ui/` holds the Custom UI panel and log.
- `seed/` holds the evaluation project.
- `film/` holds the submission film, built from screens rendered with receipts captured on the live site.

## Licence

MIT. Poppins font files: SIL Open Font License 1.1.
