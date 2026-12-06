// Verdict for Jira, replacement film v4 (2026-12-06): every line of narration re-read in one voice (the hackathon
// narrator, "Brian"), in v3's approved order: intro on the thumbnail, the live window, the problem statement, the eval
// cards and the outro. Copy rules: the model is never named, no em dashes, no platform wording, claims 34/40, 15/40,
// 26/40 from eval/results.json. The film build places each clip at its slot (film/v4/build.py).

export const SCENES = [
  { id: 'intro', voiceover: 'Jira is where engineering teams track their work. Verdict for Jira reads an issue, and returns a plain-English verdict.', },
  { id: 'live', voiceover: 'Here it is, running live in Jira.', },
  { id: 'reads', voiceover: 'Verdict reads the issue, its links, the blockers behind its blockers, the Confluence pages it points to, and similar issues in the project. Before the model says a word, the facts are checked in code, and only the calls those facts allow are on the table.', },
  { id: 'evidence', voiceover: 'Every verdict carries its evidence, and a receipt you can check.', },
  { id: 'check', voiceover: 'Nothing posts until every citation passes a check. The object has to exist, and what the verdict says about it has to be true.', },
  { id: 'refused', voiceover: 'A made-up ticket is refused.', },
  { id: 'retry', voiceover: 'The model gets one retry, and if it still cannot prove its case, the call drops to Risky.', },
  { id: 'decision', voiceover: 'This one goes against a decision the team already made.', },
  { id: 'where', voiceover: 'Press Run Verdict in the issue panel, or add the label verdict to any issue.', },
  { id: 'receipt', voiceover: 'Each verdict ends with a cryptographically signed receipt. Change a single word, and it no longer verifies.', },
  { id: 'accept', voiceover: 'When someone on the team accepts or rejects the call, that is signed too, and tied to the verdict.', },
  { id: 'log', voiceover: 'Every call lands in the log, with the chain unbroken.', },
  { id: 'bridge', voiceover: 'That is what it does. Here is why we built it.', },
  { id: 'hook', voiceover: 'We kept running into the same problem in Jira. Every sprint, someone picked up a ticket, and almost nobody checked what was sitting around it.', },
  { id: 'twice', voiceover: 'We had the same work in our backlog twice, written in completely different words. It got built twice, and we only found out in code review.', },
  { id: 'chain', voiceover: 'We picked up tickets that looked ready, but they were waiting on a service that was waiting on something else. The block was two links away, so we only saw it when the work stalled.', },
  { id: 'decisions', voiceover: 'And we started tickets that went against decisions we had already made, written on pages nobody opened again. Like this one, which asks to store card numbers, when our decision says we never store them.', },
  { id: 'trust', voiceover: 'We tried asking an assistant. It sounded just as sure when it was wrong, and it gave us nothing we could check.', },
  { id: 'title', voiceover: 'So we built the tool we wanted: Verdict for Jira. It makes one call on an issue: Duplicate, Ready to Build, Blocked, or Risky. Every reason is cited, checked, and signed.', },
  { id: 'tested', voiceover: 'We tested it on forty issues with known answers, through the app itself.', },
  { id: 'full', voiceover: 'With the full context, the model got thirty four right.', },
  { id: 'text', voiceover: 'With the issue text alone, it got fifteen.', },
  { id: 'rules', voiceover: 'Rules on their own got twenty six.', },
  { id: 'close', voiceover: 'Verdict for Jira. Know what you are building, before you build it.', },
];
