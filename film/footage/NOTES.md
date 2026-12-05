# Verdict live footage (raw)

Recorded 2026-12-05 on https://incdribble.atlassian.net with the production Verdict for Jira app
(app id 045cc2f3-2cac-4824-948d-51e39d466311). Everything on screen is live: real Jira and Confluence
pages, real Forge panel, real verdict calls. No mockups, no edits, no narration.

## Format

- 1920x1080, H.264, 30 fps constant frame rate, MP4, no audio.
- Captured from Chrome's own renderer at a true 1920x1080 viewport (the laptop screen is 1366x768,
  so the page was rendered at 1080p off screen and captured frame by frame). Chrome window frame,
  tabs and address bar are not in the shot, only the page.
- Motion is captured at roughly 12 to 15 unique frames per second (the laptop's limit at 1080p);
  frames are held to make 30 fps. Static moments are sharp.
- The cursor is drawn into the page (a black arrow) because synthetic input does not move the OS
  cursor. It moves slowly and pauses on each result.
- Clips include idle stretches while the Forge panel loads (it can take 30 to 40 seconds to appear)
  and while I checked the screen. Trim freely.

## Times

All times are mm:ss from the start of each clip, accurate to about 1 second.

### scene1-board.mp4 (0:17)
- Issue: TAL board (Kanban), seeded invoicing issues. No verdict.
- 0:00 board in view; 0:03 cursor on Backlog column; 0:03 to 0:10 slow scroll down the Backlog
  through TAL-41 to TAL-66; 0:11 cursor moves to In Progress; ends 0:17.

### scene2-duplicate.mp4 (1:09)
- Issue: TAL-46 "Throttle API requests per key to stop abuse".
- Verdict shown: DUPLICATE, citing TAL-6 "Rate limit the public API per token" (In Progress).
  Receipt #VRD-R-106P4FS9, "Receipt verified", 1/1 citations resolved.
- Why TAL-46 and not TAL-44: TAL-44 already had a Verdict comment from Dec 4, and the brief says not
  to use issues that already have Verdict comments, so I used the first listed fallback. First run on
  TAL-46 returned Duplicate, so no re-run.
- The Verdict panel was already on the issue (it was added during a failed first take that ran no
  verdict), so this clip starts with "No verdict yet" instead of opening the panel from the apps button.
  Scenes 3 and 4 show the panel being opened from the apps button.
- 0:08 Run Verdict clicked; 0:08 to 0:22 working; 0:23 Duplicate appears;
  0:24 to 0:39 idle on the result; 0:40 scroll to the graph and evidence; 0:55 hover TAL-6 in the
  graph; 0:59 hover the cited link "TAL-6 Rate limit the public API per token" in Evidence;
  1:05 receipt in view (SHA-256, Ed25519, "The verdict verifies"); ends 1:09.
- The cited issue was hovered, not clicked (clicking opens a new browser tab).

### scene3-blocked.mp4 (1:49)
- Issue: TAL-52 "Apply late fees automatically".
- Verdict shown: BLOCKED, citing TAL-11 "Scheduler service for timed jobs" (In Progress, linked as
  "is blocked by"). Receipt #VRD-R-1FG31VZN.
- 0:03 hover the "is blocked by TAL-11" link on the issue; 0:06 apps button clicked; 0:09 "Verdict"
  chosen from the apps menu; 0:10 to 0:43 panel loading (blank); 0:44 panel shows "No verdict yet";
  0:50 Run Verdict clicked; 1:02 Blocked appears; 1:12 scroll to graph and evidence;
  1:16 to 1:22 "What would change this call" (TAL-11 is completed and resolved);
  1:27 scroll down to Activity; 1:38 the comment Verdict posted ("Verdict: Blocked" with evidence,
  what would change this call, and receipt); 1:41 hover the TAL-11 link in the comment;
  1:44 receipt lines in the comment; ends 1:49.

### scene4-risky.mp4 (2:31)
- Issue: TAL-66 "Allow deleting sent invoices".
- Verdict shown: RISKY, citing the Confluence decision page "Decision: sent invoices are immutable"
  (space Tally Decisions). Receipt #VRD-R-15XKF53O.
- 0:03 hover the web link "Decision: sent invoices are immutable" on the issue; 0:05 apps button
  clicked; 0:08 "Verdict" chosen; 0:09 to 0:40 panel loading; 0:44 Run Verdict clicked;
  1:00 Risky appears; 1:06 scroll to graph and evidence; 1:18 hover the decision page node in the
  graph; 1:22 cited page link clicked in Evidence.
- CUT NOTE: the panel opens the cited page in a new browser tab, which this capture cannot see. So
  at 1:38 I loaded the same Confluence URL in the recorded tab
  (/wiki/spaces/TALLY/pages/622593/Decision+sent+invoices+are+immutable). 1:22 to 1:38 is the
  Jira page holding still while that happened. Cut from 1:23 straight to 1:40.
- 1:40 Confluence page fully shown; 2:00 cursor on the decision text ("once an invoice is sent it
  cannot be edited or deleted"); 2:03 browser back; 2:12 back on TAL-66; 2:27 cursor on the Risky
  verdict; ends 2:31.

### scene5-ready.mp4 (0:45)
- Issue: TAL-71 "Show a 'Paid' badge on invoice list rows".
- Verdict shown: READY (the panel's label is "Ready to Build"), citing the Confluence page
  "Invoice list design notes". Receipt #VRD-R-MPED0910.
- 0:03 to 0:06 a Jira hover card pops up as the cursor passes the web link (trim if unwanted);
  0:07 Run Verdict clicked; 0:20 Ready to Build appears; 0:25 scroll to graph and evidence;
  0:37 cursor on the headline; 0:41 hover the cited "Invoice list design notes" link; ends 0:45.

### scene6-receipt.mp4 (1:01)
- Issue: TAL-52 (same issue as scene 3, recorded straight after it).
- Shows: the receipt block, its passing check, Accept, and the recorded outcome.
- 0:00 to 0:03 scroll up from the comment to the panel; 0:16 cursor on the receipt hashes
  (SHA-256 and Ed25519); 0:21 cursor on "The verdict verifies; no outcome recorded yet.";
  0:27 cursor on the green Accept button (the tick under "Your call"); 0:29 Accept clicked;
  0:30 the row changes to "Brian Simiyu, Accepted, 2026-12-05 20:38 UTC, signed" and the receipt
  line changes to "Verdict and accepted outcome both verify."; 0:44 cursor on the accepted row;
  0:47 cursor on "Verdict and accepted outcome both verify."; 0:52 scroll up; 0:57 hover the
  green "Receipt verified" badge; ends 1:01.
- Personal info note: the Accept row shows the Atlassian account's display name and initials
  (Brian Simiyu, "BS"), which is how Verdict signs the human call. Blur it if you prefer.
- There is no separate "verify" button in the panel; the check is the "Receipt verified" badge and
  the "verifies" line in the receipt.

### scene7-log.mp4 (1:49)
- Page: TAL project page "Verdict Log" (project tab).
- Shows: Calls 1 Ready to Build, 2 Blocked, 1 Risky, 2 Duplicate, 100% People agreed (1 of 1),
  100% Citations resolved; Receipts table with today's four new receipts (TAL-71, TAL-66, TAL-52
  Accepted, TAL-46) above the two from Dec 4 (TAL-44, TAL-60); "Chain unbroken" badge; Signing key
  line "All 6 receipts verify and the chain is unbroken."
- 0:04 Verdict Log tab clicked; 0:06 to 0:38 app loading (skeleton); 0:39 log appears;
  0:40 to 0:58 idle; 0:59 cursor across the call counts; 1:08 cursor down the new receipt rows;
  1:14 TAL-52 "Accepted"; 1:17 "Chain unbroken" badge; 1:22 "All 6 receipts verify and the chain
  is unbroken."; 1:27 clicked the shield icon in the left rail (it does nothing visible);
  1:33 to 1:43 slow scroll down and back up; ends 1:49.

## Things SZA should know

- No verdict errored. Every verdict matched the expected call on its first run.
- Every receipt says "Read N from Jira, 0 from the Teamwork Graph (graph not reachable on this
  run)". That is the app's own honest status line, shown live; I did not hide it.
- "1 new comment" pill appears at the bottom of the panel after each verdict (Jira's own UI).
