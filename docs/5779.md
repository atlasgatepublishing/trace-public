# Lane CF: Inside Facebook

Round 12, The Back Rooms, Henton Lipskis investigation, Atlas Gate Publishing
Prepared December 9, 2026
Status: Internal research document. Not for publication in this form.

## Standing label for everything in this file

Everything harvested here is **alleged in a source** at best: unverified public talk on Facebook, read on December 9, 2026 through the Facebook connector on the user's already connected account. Nothing in this lane verifies any comment. Nothing here states or implies that any named person committed or was involved in the death of Norma J. Lipskis. Where a comment accused a named private individual, this file records only the comment link and a generic descriptor, never the accusation restated. No person was contacted, messaged, reacted to, commented on, followed, or joined. No account was created. Protected source material connected to this investigation is not named, quoted, searched for, or described anywhere in this file or its evidence folder; where a connector return touched it, this file says only that a return existed and was withheld.

## Method and the walls, stated first

Work ran two ways inside Facebook, both read only:

1. The Facebook connector CLI (facebook-cli): post reads, comment reads, reaction reads, group search, group details, in group post search, and share link decoding.
2. The cross platform social search restricted to Facebook (platform=facebook), which searches Facebook posts and pages in ways web search cannot. Its full exports are saved as themselves in evidence/.

Three connector limits shape everything below, and each is a wall, not a gap in effort:

1. **The reply layer is unreachable.** The comments command returns top level comments only, with a reply count on each. It has no operation for reading the replies themselves. Across the three page threads re-read in this lane, the hidden reply layer totals at least 41 replies (30 on Springfield Leaks, 10 on Midwest Crime Ledger, 1 on the one American Dread case comment), plus 15 on a podcast group thread. Reading them requires a live browser session. This lane does not claim any thread was read beyond the top level.
2. **Commenter names are not returned.** The comments command returned text, date, reply count, and a comment link for every thread, and no author name or author ID on any comment, the same limit Round 6 hit. Commenter identity for the comment layer is a live browser task.
3. **Page history is not enumerable for pages the user does not manage.** The connector's pages commands work only on pages the user manages. There is no CLI operation that lists another page's posts. Page coverage below was therefore built from Facebook wide search, group search, share decoding, and direct post reads of every post those routes surfaced. That is a search based census, not a page scrape, and it is labeled that way wherever a negative rests on it.

## Coverage matrix

| Surface | Queries and operations run | Depth reached | Result | Wall |
|---|---|---|---|---|
| Facebook wide post and page search (social search, platform=facebook) | 12 batches, about 40 queries: Lipskis; Norma Lipskis; Willimantic; Rochester murder; Rochester cold case; Norma paired with Rochester; Petticoat Junction; Crime Stoppers and agency variants; Notorious Escapades and episode variants; Sommers variants; historical window 2013 to 2017; engagement ranking pass; author filter pass; private group name filter pass. Exports S1 to S11 in evidence/ | Every returned block read and filtered by hand | The full known case set, plus 1 new post (Sep 18, 2026 group share by the podcaster). No new page, no new case post on any named page | Search is relevance ranked, not exhaustive; a post with no matching text in caption or summary would not surface |
| Midwest Crime Ledger page | Facebook wide search under 5 query sets; direct post read; comments read; reactions read | The Oct 24, 2026 case post read in full; all 11 top level comments read; reactions counted | 1 case post found, the one Round 6 held. No earlier or later case post surfaced in any search batch | Reply layer (10 replies) unreachable; page post list not enumerable by CLI |
| Springfield Unsolved (Prez A. Dent profile) | Facebook wide search; direct post reads of both reels; comments read on reel 1 | Both Jul 21, 2026 reels read in full at post level | 2 reels, 0 comments each, confirmed at command level. No other case post surfaced | The poster is a personal profile, not a friend of the account, so timeline fetch and profile reads are closed (403 class). Any case post the search index missed is unreachable from here |
| Springfield Leaks page | Facebook wide search; direct post read; comments read; reactions read | Feb 6, 2025 post read in full; all 16 top level comments read; reactions counted | The 1 case post Round 6 held, re-captured. No second case post surfaced | Reply layer (30 replies) unreachable; commenter names not returned |
| Notorious Escapades (show presence on Facebook) | 3 dedicated search batches (S2, S6, S10) plus group searches in 2 public groups; profile lookup on the show's mention ID | Every Facebook trace of the show that search and the CLI can reach | No dedicated show page post about the case exists in the reachable layer. Episode 55 promotion exists only in the podcaster's own group posts. Episode 102 has no Facebook post at all in any batch. A show profile or Page exists as a mention target (ID on file in evidence) but its profile read returned 403 | The show profile itself is a live browser surface; nothing on it was read |
| Crime Stoppers of Sangamon and Menard Counties page | Facebook wide search under Crime Stoppers, cashfortips, reward, and cold case query sets (S3, S5); group search for a Crime Stoppers group | Search depth only; no case post was returned by any batch, so there was no post ID to read | Negative confirmed inside Facebook: no case post, appeal, comment, or reply from the Crime Stoppers page surfaced in any of about 40 queries. Round 6's negative holds | A page post that never uses the searched words would not surface; page post list not enumerable by CLI. Live browser page scroll is the only full test |
| Rochester Police Department page | Facebook wide search under agency and case query sets (S3, S5, S11) | Search depth only | No case post surfaced. Negative stands, same as Round 6 | Same search limit as above |
| Sangamon County Sheriff's Office page | Facebook wide search under agency and case query sets (S3, S5) | Search depth only | No case post surfaced. Negative stands, same as Round 6 | Same search limit as above |
| Podcasters on Facebook group (public, 120,000 members per Round 6) | In group search: Lipskis, Norma, Rochester, Notorious Escapades; direct post reads; comments reads | All 4 case or show posts the searches return, read at post level; comments read on 3 of them | The 2 case posts Round 6 held, re-captured; 1 show guest solicitation post (Jan 28, 2025) newly read with its 7 top level comments; the announcement's 2 comments still return 0 through the CLI | In group search indexing is unreliable (a query for Norma returned nothing although a case post contains the name); the 2 announcement comments are a live browser item |
| Midwest & Arkansas: Missing, Murdered & Unsolved group (public, 815 members) | Found through Facebook wide search; group details read; in group search for Lipskis, Rochester, Norma, with paging | Complete in group result at CLI depth: 2 posts, both read at post level; share link decoded | NEW SURFACE, not in Round 6. Both posts are the podcaster's own: a Sep 18, 2026 share of episode 55 and an Oct 31, 2026 share of the Midwest Crime Ledger post. 0 comments on both | None at CLI depth for the searches run; in group search indexing caveat applies |
| Rochester Illinois News and Information group | Group details via search; in group post search for Lipskis; Facebook wide search filtered to the group name | Non member surface only | CLOSED private group, 877 members. In group search returned 0, which is a non member result, not proof of absence | Private group, account is not a member, joining prohibited. Live browser cannot fix this either without membership |
| Who's Your Teacher in Rochester, IL? group | Group discovery | Details only | CLOSED private group, 7,000 members | Same private group wall |
| Rochester Elementary School PTO group | Group discovery | Details only | CLOSED private group, about 1,000 members | Same private group wall |
| Sangamon County Scanner 2.0 group | Group discovery; in group post search for Lipskis | Non member surface only | CLOSED private group, 37,000 members. In group search returned 0, a non member result | Same private group wall |
| Rochester Illinois Lost Pets group (public) | In group search for Lipskis and Willimantic | Full search depth | 0 posts. Clean negative, public group | None |
| Remembering Springfield, IL group (public) | In group search for Lipskis and Petticoat | Full search depth | 0 posts. Clean negative | None |
| Remembering Springfield Illinois Good Old Days group (public) | In group search for Lipskis | Full search depth | 0 posts. Clean negative | None |
| American Dread page | Direct post read; comments read | Post read in full; 20 of 22 metadata comments returned at top level | The 1 case comment Round 6 held, re-captured, with its 1 reply still hidden | 2 metadata comments unaccounted for at CLI depth and no cursor was returned to page further; reply layer unreachable |
| Nextdoor | Not attempted | None | Out of scope for the Facebook connector, as in Round 6 | No connector route exists |

## Findings, keyed to captures

Capture files: evidence/capture-log.md (every operation, query, count, and ID), evidence/cli-captures.md (structured extracts of every CLI read), and evidence/social-search-01 to 11 (the social search exports as themselves).

### What is new in this lane (not held by Round 6)

**CF 1. A second Facebook home for episode 55, posted by the podcaster herself in September 2026. Documented (connector post read, C15; group details, G18).**
On September 18, 2026, the podcaster posted the episode 55 Spotify link into the public group Midwest & Arkansas: Missing, Murdered & Unsolved (815 members), with her own words, in close excerpt: a case from Rochester, Illinois that she covered, it remains unsolved, please listen and share thoughts. The share image carries the show name. 0 comments, 2 reactions. Round 6 knew episode 55 promotion only from the Podcasters group announcement and the Springfield Leaks share. This is a third placement, and the latest dated Facebook promotion of the episode this investigation has found.

**CF 2. The podcaster amplified the Midwest Crime Ledger post into the same group on October 31, 2026. Documented (post read, C16; share decode, C17).**
The post's only content is a Facebook share link. Decoded through the connector, it resolves to the Midwest Crime Ledger case post of October 24, 2026. So the share chain is documented end to end: Ledger post, then the podcaster's own share of it into a cold case group one week later. 0 comments, 4 reactions. This also explains part of the Ledger thread's shape: its audience was in part delivered by the podcaster.

**CF 3. The Ledger thread was still receiving engagement on December 7, 2026. Documented (comments read, C5).**
The newest top level comment on the Ledger post is dated December 7, 2026, two days before this lane ran, and it tags two national true crime shows (Annie Elise x 10 to LIFE and Crime Weekly). The thread is not dead; it is an active tip and coverage funnel as of this week. The comment asserts no fact about the case.

**CF 4. The show's guest solicitation post, January 28, 2025, read with its comments for the first time. Documented (post read, C18; comments read, C19).**
One week before the episode announcement, the podcaster posted in Podcasters on Facebook, in substance: looking for guests for Notorious Escapades; the show covers pop culture, current events, and true crime; she also wanted a mental health person, a relationship expert, or anyone with an interesting story. 7 top level comments were returned and read in full. Every one is a guest offer from another podcaster or a mental health professional. None mentions this case, Rochester, any agency, any records production, or any named investigator. On the mandate's specific look fors: no producing agency, no records production statement, and no Harris or Sommer reference appears in this thread. One comment contains the commenter's own business email address; it is not reproduced in this lane's files.

**CF 5. A Notorious Escapades Facebook profile or Page exists, and the CLI cannot open it. Documented (group search result, G10; failed profile read, C20).**
A Podcasters group welcome post of November 2, 2026 tags a profile named Notorious Escapades (mention ID recorded in evidence/cli-captures.md). Round 6 reported that no dedicated show page was found. The narrower truth, documented here: a show profile or Page exists as a mention target, but profile info on its ID returned HTTP 403 Profile Not Accessible, guidance returned nothing, and no post by it surfaced in any search batch. Whether it carries case posts is untested. This is a live browser requirement, stated in the leads.

**CF 6. Reaction counts, captured for the first time. Documented (reactions reads, C3 and C6).**
Springfield Leaks post: 143 reactions (80 Like, 62 Sad, 1 Wow). Midwest Crime Ledger post: 101 reactions (76 Like, 17 Sad, 4 Love, 4 Wow). Round 6 carried platform summary like counts only.

**CF 7. The AR 16 poster identity exists in the connector return. Documented as a return, content withheld.**
Round 6 and the Lane AZ note recorded that a poster name for the May 29, 2025 unacknowledged tips post was returned by one connector route. This lane confirms a poster identity for that post is returned by the comments read summary. Under this investigation's standing protection rule, the identity is not reproduced, recorded, or used anywhere in this lane's output, and no search was run on it. The coordinator should treat AR 16's authorship as known to the platform, protected in this file, and not a lead to pursue from this lane.

### What Round 6 held, re-verified at the same or better depth

**CF 8. Springfield Leaks thread, complete at top level. Documented (C1, C2, C3).**
Same post, same 16 top level comments, same content as AR 1 to AR 10. Nothing has been added to the thread since May 8, 2025. The reply layer is now counted exactly: 30 replies sit under the 16 comments, and the single largest hidden block, 8 replies, hangs under the comment that does nothing but tag the Crime Junkie Podcast page. The substantive comments (AR 2, AR 3, AR 4, AR 5, AR 6) each carry 1 to 3 hidden replies. Whether any reply adds a fact is unknowable from the CLI.

**CF 9. Midwest Crime Ledger post and thread. Documented (C4, C5, C6).**
Same post text as AR 13, including the July 31, 2013 no suspect assertion and the (217) 498-7125 tip number. Same 11 top level comments as AR 14 in substance, all thanks, tags, and one "She was such a nice lady!" with no detail, plus the December 7, 2026 tag comment at CF 3. The podcaster's "yes more coverage" comment from the Round 6 platform summary is again absent from the top level return, which places it in the reply layer with growing confidence: two independent top level reads, eleven months of platform summaries aside, have never contained it.

**CF 10. Springfield Unsolved reels. Documented (C9, C10, C11).**
Both reels re-read at post level. Captions match AR 11 and AR 12. Comments are 0 on both, now confirmed by a comments read command and not only by post metadata.

**CF 11. American Dread thread. Documented (C7, C8).**
The post now shows 22 comments in its metadata, against 20 returned at top level with no cursor to page further. Round 6 also received 20. The one case comment (AR 17) is unchanged and carries 1 hidden reply. The other 19 returned comments name other cases only.

**CF 12. Podcasters group case posts. Documented (C12, C13, C14, G7 to G10).**
The February 3, 2025 announcement (AR 15) still shows 2 comments in its metadata and still returns 0 through the comments command. That gap has now persisted across Round 6, the Lane AZ remediation, and this lane. The May 29, 2025 post (AR 16) is unchanged: 0 comments, 0 reactions.

### Episode 102 and the other mandate look fors

**Episode 102: not found on Facebook.** Three search batches carried episode 102 queries, including a batch built only for it (S10). Zero case relevant blocks returned. No Facebook post promotes, shares, or discusses an episode 102 treatment of this case in any surface this lane could reach. Label: not found inside Facebook, which is a search result, not proof no such post exists on the unreachable show profile at CF 5.

**Producing agency, dates, records production statements:** No Facebook post or comment in any thread read in this lane names a producing agency for the show, states a records production, or gives episode production dates beyond the post dates themselves. The show's own framing, from CF 4, is pop culture, current events, and true crime, with the host soliciting guests a week before the episode aired.

**Listener tips discussion:** The only tips discussion on Facebook remains what Round 6 held: the AR 5 comment (the County should act on tips received), the AR 16 post (tips submitted and unacknowledged), and the chief's statements carried inside the episode itself, which sit on Spotify, outside this lane. Nothing new in this lane adds to or undercuts either side of that tension.

**Harris and Sommer references:** The Springfield Leaks caption names the Rochester police chief by the spelling Sommers, as Round 6 recorded. No other Sommer or Sommers reference, and no Harris reference of any kind, appears in any post or comment read in this lane. Sommers variants were also run as Facebook wide queries (S6, S10) and returned nothing beyond the known items.

## Exact scoped negatives

Each negative below is scoped to the route named. None of them is a claim about all of Facebook.

1. **Crime Stoppers page, case material: not found.** Across about 40 Facebook wide queries in 12 batches, including Crime Stoppers, cashfortips, reward, and cold case phrasings, no post by the Crime Stoppers of Sangamon and Menard Counties page about this case was returned. Round 6's negative is confirmed inside Facebook by the search route. A page scroll in a live browser is the only stronger test.
2. **Rochester Police Department page, case post: not found** by the same search route across the same batches.
3. **Sangamon County Sheriff's Office page, case post: not found** by the same search route across the same batches.
4. **Episode 102, any Facebook post: not found** across 3 dedicated batches.
5. **Notorious Escapades group: does not exist** in group search (0 results). A profile or Page by that name exists (CF 5) but is unreadable by CLI.
6. **Springfield Unsolved group: not found.** Group search under that name returns Ohio, Missouri, and Connecticut groups only. The Springfield IL presence is the Prez A. Dent personal profile.
7. **Case discussion, 2013 to 2017: not found.** A date windowed Facebook wide search for 2013 to 2017 returned zero post blocks. Nothing in the reachable Facebook layer predates February 2025, confirming Round 6's shape of the record.
8. **Public Rochester and Springfield memory groups: no case posts.** Rochester Illinois Lost Pets (Lipskis, Willimantic), Remembering Springfield, IL (Lipskis, Petticoat), and Remembering Springfield Illinois Good Old Days (Lipskis) each returned 0 posts at full in group search depth.
9. **Accusations in this death: zero found, again.** In every thread read in full at top level in this lane, no comment names a suspect, a person of interest, or anyone as involved in this death. The one accusation comment in the harvest concerns an unrelated case and is recorded as a descriptor only (evidence/cli-captures.md, section 1).
10. **Private groups: untested, not negative.** Rochester Illinois News and Information, Who's Your Teacher in Rochester, IL, Rochester Elementary PTO, and Sangamon County Scanner 2.0 are CLOSED groups the account does not belong to. In group searches run from outside returned 0, which is the expected non member result and proves nothing about what is inside. Nextdoor remains untested by any route available to this lane.

## Live browser requirements for the coordinator

This lane used no live browser, as instructed. The following cannot be done by the connector at all and are handed up as exact requirements:

1. Read the reply layer on the Springfield Leaks post (30 replies), the Midwest Crime Ledger post (10 replies, including locating the podcaster's "yes more coverage" comment), and the American Dread case comment (1 reply).
2. Recover commenter names for the substantive Springfield Leaks comments (AR 2, AR 3, AR 4, AR 5, AR 6) from their comment links, which are all in evidence/cli-captures.md, section 1.
3. Read the 2 comments on the February 3, 2025 Podcasters group announcement that the CLI has never returned.
4. Open the Notorious Escapades profile or Page (ID in evidence) and census its posts for episode 55, episode 102, and any other case material.
5. Scroll the Crime Stoppers, Rochester Police Department, and Sangamon County Sheriff's Office pages directly, the only full test of the search based negatives at items 1 to 3 above.
6. Account for the 2 American Dread metadata comments the CLI did not return.

## Leads for the breadcrumb register

1. **The reply layer on the three page threads.** Disposition: assign as a live browser task. It is the single largest unread body of case talk on Facebook (at least 41 replies), it likely contains the podcaster's own comment on the Ledger post, and the 8 reply block under a bare Crime Junkie tag on the Leaks thread is an anomaly worth one look. Expected yield is low but this is the last unread layer.
2. **The Notorious Escapades profile (CF 5).** Disposition: live browser check, one pass. Settles whether a show page carries episode 102 or any case post the search index never surfaced. If it carries nothing, the Facebook census of the show is closed.
3. **The Midwest & Arkansas group as a standing watch surface (CF 1, CF 2).** Disposition: add to the periodic recheck list, low frequency. It is a public cold case group where the podcaster personally places this case, its rules bar rumors, and the Ledger share shows material moves there within a week. A quarterly in group search for Lipskis costs minutes.
4. **The December 7, 2026 Ledger tag comment (CF 3).** Disposition: note only, no action. It shows the thread still funnels toward national shows. If a national show ever covers the case, this thread is where the local reaction will land first.
5. **Commenter identities on the Leaks thread (AR 2 to AR 6).** Disposition: live browser, only if the coordinator wants the firsthand claimants identified. The late 1980s Springfield neighbor (AR 3) is the one identity with records value, because the move date claim is testable once a name exists. No contact is recommended from this lane; identification only, for the records lanes to test the claim.
6. **AR 16 authorship (CF 7).** Disposition: closed in this lane. The identity is platform known and protected here. Do not route it to any other lane as a lead.
7. **Agency and Crime Stoppers page negatives.** Disposition: accept the search based negatives as the working record, and fold the live browser page scroll into any future browser session already tasked to Facebook, rather than tasking a session for this alone.

## Lane CF bottom line

Round 12 inside Facebook confirms Round 6's picture and extends it in exactly three places: the podcaster carried episode 55 into a second public group in September 2026 and carried the Midwest Crime Ledger post into the same group in October 2026, the Ledger thread was still drawing engagement two days ago, and the show's own Facebook profile exists but sits behind a CLI wall. Everything else is a firmer version of what Round 6 held: the same posts, the same top level comments, the same agency and Crime Stoppers negatives now tested inside Facebook across about 40 queries, and the same two hard walls, the reply layer and commenter names, which only a live browser can pass. No Facebook material in any reachable surface names a suspect, dates the case discussion before February 2025, or adds a fact about the night of July 25, 2013.

## Evidence index

- evidence/capture-log.md: every operation run, with date, query or page, CLI operation, result count, and URL or ID.
- evidence/cli-captures.md: structured captures of every post, thread, group, and reaction count read through the CLI.
- evidence/social-search-01-core-terms.xml through social-search-11-ledger-leaks-pages.xml: the 11 Facebook wide social search exports, saved as themselves (batches S1 to S11; batch S12 returned zero blocks and produced no export).
