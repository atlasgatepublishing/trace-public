# Lane E Report: Facebook Reply Layer, Read Only

Round 14, New Evidence, Henton Lipskis investigation, Atlas Gate Publishing
Prepared December 10, 2026, captures run 11:51 to 11:54 a.m. America/Chicago
Status: Internal research document. Not for publication in this form.

## Standing labels and walls

Everything harvested here is Alleged in a source at best: unverified public talk on Facebook, read through the Facebook connector CLI on the already connected account. Nothing in this lane verifies any comment. Nothing here states or implies that any named person committed or was involved in the death of Norma J. Lipskis. Where a comment accused a named private individual in an unrelated case, this report records only a generic descriptor, never the accusation restated.

Read only, as assigned: no post, comment, reaction, message, friend or follow request, join, or spend was made. No person was contacted. Identification of commenters is limited to what Facebook itself showed on the content read. Protected source material connected to this investigation is not named, quoted, searched for, or described anywhere in this report or its capture files, and nothing under the case folder's DO NOT PUBLISH folder was opened.

Method note on captures: capture files in this folder are structured JSON extracts of the CLI responses, in the capture style Rounds 6 (Lane AZ) and 12 (Lane CF) used, with post IDs, dates, counts, comment IDs, reply counts, comment URLs, and short content summaries. Long post captions are summarized, not reproduced. Every capture is indexed in metadata.tsv with a relevance column added under the December 10 addition to this assignment.

Method note on depth: under the same addition, no item in this lane was walled on a first failure. Every failed or empty read was retried once by a next route (a different command, a different name or query form, a group posts listing, or a timeline fetch) before it was walled. The widened routes are stated per item below and indexed in capture file 09-widened-routes.json.

## The one structural finding of this round

Documented (CLI responses, capture files 02, 04, 05, 06): the connector comments command still returns top level comments only, with a reply count on each comment, no author name or author ID on any comment, and no operation for reading replies. That is the same wall Rounds 6 and 12 recorded, confirmed a third time on fresh reads in this round. The reply layer therefore remains unread by the CLI: 30 replies on the Springfield Leaks post, 10 replies on the Midwest Crime Ledger post, and 1 reply on the American Dread case comment, 41 replies in total. There is no second CLI route for replies: the command returned no paging cursor on either page thread, so there was no cursor route to follow. Every reply item below is therefore a DEVICE PASS entry, with exact steps.

Commenter names, lead 2 of the register: Not found by the CLI, again. No comment in any thread in this round carried an author_name or author_id field. The only names Facebook itself showed inside the content read are post owners (Springfield Leaks, Midwest Crime Ledger, American Dread, Casey Rae) and names inside comment text tags, recorded in the capture files where they appear (a friend tagged in one Leaks comment, and an individual tagged in one Ledger comment). No other commenter name is stated anywhere in this lane, because Facebook did not return one.

## Item 1 and lead 2: Springfield Leaks post and its reply layer

Captured: 01-springfield-leaks-post.json and 02-springfield-leaks-comments.json.
Documented: the post of February 6, 2025 (post_id 1014472660718401) was re-read in full at post level. Its caption is the page's own sentence about Casey Rae sitting down with Rochester Police Chief Tim Sommers, the podcast link, and the Crime Stoppers notice republished in full. Reactions re-read: 143 total (80 Like, 62 Sad, 1 Wow), matching Round 12.
Documented: all 16 top level comments were returned, with no paging cursor. Their content matches Round 6 AR 2 to AR 10 and Round 12 CF section 1, comment by comment, and nothing has been added to the thread since May 8, 2025. In substance: three firsthand claims (a high school employee of a few years, a late 1980s Springfield neighbor, a July 2013 new arrival down the street), one claim that the County should act on the tips it received, one claim that the episode had been heard 235 times, one question about family ancestry DNA, one claim about a different Rochester case from 1995, one descriptor only unrelated accusation, and the rest sympathy, praise, and tags.
Walled: the 30 replies. Reply counts per comment are in capture file 02. The largest hidden block, 8 replies, sits under the comment that does nothing but tag the Crime Junkie Podcast page. The substantive comments AR 2 to AR 6 carry 3, 1, 2, 1, and 1 replies respectively.
Not found: commenter names for AR 2 to AR 6, or for any comment on the thread.

DEVICE PASS, Item 1 and lead 2:
1. On a device signed in to Facebook, open the post: https://facebook.com/100064670292751/posts/pfbid0PAR1656iXcGv1zBk8aoyxApKuVypRFEoSSpcxM7LnK8QetjCTS7wAMmBHVRexC3el/
2. Set the comment view to All comments, not Most relevant, so hidden and low ranked replies show.
3. For each of the 16 comments, tap View replies and expand every reply thread in full. The comment IDs, dates, and reply counts to check against are in capture file 02-springfield-leaks-comments.json. The priority threads are comment_id 29301306889460099 (8 replies), 592715746882372 (3 replies, the high school employee claim), 686148517351876 (5 replies), 603554732305124 (2 replies), and the AR 3, AR 5, and AR 6 comments 618637527538048, 1079714380580132, and 1008929384681003 (1 reply each).
4. Screenshot each expanded thread in full, and record each commenter and replier name exactly as Facebook shows it, beside the comment_id it belongs to.
5. Do not react, comment, message, or send a friend request to anyone. Read and capture only.

## Item 2: Midwest Crime Ledger post and its reply layer

Captured: 03-midwest-crime-ledger-post.json and 04-midwest-crime-ledger-comments.json.
Documented: the post of October 24, 2026 (post_id 122156861487206304) was re-read in full at post level, including the assertions Round 6 flagged: by July 31, 2013 police had not identified a suspect, and tips should go to the Rochester Police Department at (217) 498-7125. Reactions re-read: 101 total (76 Like, 17 Sad, 4 Love, 4 Wow), matching Round 12.
Documented: all 11 top level comments were returned. In substance they are thanks, tags of American Dread and of the Crime Junkie Podcast page, one firsthand claim with no detail (she was such a nice lady), a prayer emoji, an Interesting with no detail, and the December 7, 2026 comment tagging Annie Elise x 10 to LIFE and Crime Weekly, which is still the latest activity on the thread. Nothing new has been added since Round 12 ran on December 9, 2026.
Walled: the 10 replies, and with them the podcast host's own comment. That comment, known only from the Round 6 platform summary (in substance, yes more coverage, and a statement that she is the only podcaster to cover this case), is again absent from the top level return. Three independent top level reads (Rounds 6, 12, and 14) have never contained it, which places it in the reply layer with growing confidence. Label: Alleged in a source (the Round 6 platform summary), not connector read in any round.
Not found: commenter names for any comment on the thread.

DEVICE PASS, Item 2:
1. On a device signed in to Facebook, open the post: https://facebook.com/61586189141913/posts/pfbid0bzu9ff8MDypP37dtHFPYLBdzhtMgtU6DZ4bja631yMe2LE7aG8XA6FF3stjxTHVwl/
2. Set the comment view to All comments.
3. Expand View replies under every comment. Reply counts to check against are in capture file 04-midwest-crime-ledger-comments.json: 2 replies under the first comment (comment_id 1425237999819273, October 24, 2026, 7:56 p.m.) and 1 reply each under eight other comments.
4. Look first for the podcast host's own comment in substance quoted above, and record which comment it replies to, its exact date, and the name as shown.
5. Screenshot each expanded thread in full and record replier names as shown. Read and capture only, no reactions, comments, or messages.

## Item 3: American Dread case comment, its reply, and the 2 unaccounted metadata comments

Captured: 05-american-dread-post-and-comments.json.
Documented: the post of August 23, 2026 (post_id 122167268558990867), which asks followers to name one unsolved case they keep checking on, was re-read. Its metadata still shows 22 comments. The comments command returned 20 top level comments, with no paging cursor. The one case comment (comment_id 935445472282816, August 23, 2026, 9:38 a.m.) is unchanged: it names Norma Lipskis, Rochester IL, and says she was found dead in her home on July 25, 2013. It asserts nothing new. The other 19 returned comments name other cases only.
Widened route run: the post was re-read by the alternate pfbid URL that the comments response itself returned in its summary. Same post, same post_id, metadata comments still 22. The gap did not close.
Walled: the case comment's 1 reply, and the 2 metadata comments no route returned (22 in metadata against 20 returned, in Rounds 6, 12, and 14 alike). Whether those 2 are deleted, hidden, or a metadata accounting artifact is not stated by the connector.

DEVICE PASS, Item 3:
1. On a device signed in to Facebook, open the post: https://facebook.com/61579726018372/posts/pfbid02x3zB4r9xvrPX83tYdhGrJorD9AhLHTfLbXGVhVfrQU9mi1GsbNMTUxX6Ui7mYQQ7l/
2. Set the comment view to All comments and scroll the full thread, counting what is actually visible.
3. Open the case comment directly: the post URL above with ?comment_id=935445472282816 appended. Expand its reply and screenshot it, recording the replier name as shown and the reply text in summary.
4. Report the visible comment count seen on the device against the metadata count of 22, and note any comment the device shows that the CLI list in capture file 05 does not contain.
5. Read and capture only.

## Item 4: Podcasters group announcement, February 3, 2025, its 2 comments

Captured: 06-podcasters-group-announcement.json.
Documented: the announcement post (post_id 10170596079960374, Casey Rae, February 3, 2025) was re-read. Post read metadata still shows 2 comments. The comments command returned 0, with the CLI result note that no results matched.
Widened routes run, two of them: (a) the group posts listing for group 13344770373 under the query Lipskis returned only the May 29, 2025 post, not the announcement, the same in group indexing gap Round 12 recorded for the query Norma; (b) the group posts listing under the query Notorious Escapades did return the announcement, and lists it at comment_count 0, which conflicts with the post read metadata count of 2. Both counts are recorded in capture file 06. The comments themselves were returned by no route.
Walled: the 2 comments, if they exist as the post read metadata says. This gap has now persisted across Rounds 6, 12, and 14, and across three CLI routes in this round alone.

DEVICE PASS, Item 4:
1. On a device signed in to Facebook, open the group post: https://facebook.com/groups/13344770373/permalink/10170596079960374/
2. Read the comment count Facebook shows on the device and open the comment section in full.
3. Screenshot any comments present, recording commenter names as shown, dates, and text in summary. If the device also shows 0 comments, screenshot the post with its comment area open, because that would settle which of the two conflicting CLI counts (2 in post read metadata, 0 in the group listing) is the live one.
4. Read and capture only. Do not comment in the group.

## Item 5: Notorious Escapades profile or Page census

Captured: 07-notorious-escapades-profile-attempt.json.
Documented: a profile or Page by this name exists as a mention target, ID 61561256707836, tagged in the Podcasters group welcome post of November 2, 2026. That ID was confirmed from a second route in this round: the Podcasters group posts listing under Notorious Escapades returned that same welcome post with the same mention ID.
Widened routes run, three of them: (a) profile info on the ID returned HTTP 403, Profile Not Accessible (the retry this assignment called for; Round 12 was the first attempt); (b) timeline fetch on the same ID, the next route, returned the same HTTP 403; (c) groups search under the show name returned 0 groups, confirming Round 12 that no group by that name exists. Guidance was run once for the 403 category in this round and returned no guidance. The CLI states the failure is not an authentication problem and reconnecting will not help.
Walled: the whole census. No profile details and no post list were returned by any route, so whether this profile or Page carries an episode 55 post, an episode 102 post, or any other case post is untested. Label: Not found at CLI depth, which is a route result, not proof of absence.

DEVICE PASS, Item 5:
1. On a device signed in to Facebook, open the profile directly: https://facebook.com/profile.php?id=61561256707836
2. Record what it is (profile or Page), its name as shown, its follower or friend count as shown, and its About details as shown. Screenshot the header and About.
3. Scroll its full post list and search within it for: Lipskis, Norma, Rochester, episode 55, episode 102, cold case. Screenshot any matching post and open its comments in full, capturing commenter names as shown.
4. If the profile does not open on the device either, record the exact message Facebook shows and screenshot it, so the wall is documented from the live surface as well.
5. Do not follow, friend, message, or react. Read and capture only.

## Item 6: Crime Stoppers, Rochester Police Department, and Sangamon County Sheriff's Office pages

Captured: 08-agency-pages-attempts.json.
Routes tried in this round, first and widened: (a) profile info on the Rochester Police Department page vanity RochesterILPolice, a vanity recorded in prior case files, returned HTTP 403, Profile Not Accessible; (b) timeline fetch on the same vanity, the next route, returned the same HTTP 403; (c) groups search under Crime Stoppers Sangamon Menard returned no Crime Stoppers group and none of the three target pages; (d) groups search under Sangamon County Sheriff returned no Sheriff's Office page; (e) groups search under Rochester Police Illinois returned an OPEN group named Rochester Police Department (group ID 129725647158365, 3,000 members), which is a group, not the department page, a surface not recorded in the Round 12 lane; (f) in group post searches in that group under Lipskis returned 0 posts, and under cold case returned 2 posts, neither case related (both are listed in the Exclusions section below and were not filed).
Documented limit: the connector Pages commands work only on Pages the user manages, per the connector Pages guide. These three pages are not managed pages, so no CLI operation lists their recent posts. No page ID or vanity for the Crime Stoppers page or the Sheriff's Office page appears in the prior lane files this lane read, so no further direct read could be grounded in a held identifier.
Not found, scoped exactly: no case related post, cold case post, or podcast post on any of the three pages was captured in this round, and no CLI route exists that could settle the question. This confirms nothing beyond the routes named. Round 12's search based negatives (about 40 Facebook wide queries) remain the working record, and a page scroll remains the only stronger test.

DEVICE PASS, Item 6:
1. Crime Stoppers of Sangamon and Menard Counties page: on a device signed in to Facebook, search the page name, open the Page (not a group), and scroll its posts back to at least January 2025. Use the page's own search, if offered, for: Lipskis, Norma, Rochester, cold case, podcast. Screenshot any matching post, open its comments in full, and capture commenter names as shown.
2. Rochester Police Department page: open the Page at the vanity RochesterILPolice (https://facebook.com/RochesterILPolice) and do the same scroll and the same five searches. Note that an open group shares this name; the target is the Page.
3. Sangamon County Sheriff's Office page: search the page name, open the Page, and do the same scroll and the same five searches.
4. For each page, record the date of the oldest post reached, so the negative, if it stays negative, carries its depth with it.
5. Read and capture only. Do not follow, message, comment, or react on any page.

## New claims found in the reply layer

None. Label: Not found. The reply layer itself was not read by any CLI route in this round, so no claim from it can be reported, and this lane does not guess at its contents. In the top level layer that was read, no claim is new to the file: every substantive comment matches what Rounds 6 and 12 already held, and no comment on any thread read names a suspect, a person of interest, or anyone as involved in this death. The claims already on file that sit in or near the reply layer are restated here only to keep their labels straight:

1. Alleged in a source (Round 6 platform summary, never connector read): the podcast host's own Ledger comment, in substance, yes more coverage, and that she is the only podcaster to cover this case. Its location in the Ledger reply layer is an inference from three empty top level reads, not a capture.
2. Alleged in a source (Springfield Leaks thread, AR 5): the County had received tips on the case by February 2025 and should act on them. Re-verified at top level in this round, unchanged.
3. Alleged in a source (Springfield Leaks thread, AR 3): the Lipskis were a commenter's Springfield neighbors in the late 1980s before they moved to Rochester. Re-verified at top level in this round, unchanged, and still the one identity with records value if the device pass returns a name.

## New breadcrumbs

1. A count conflict on the Podcasters announcement, new in this round. Documented (capture file 06): post read metadata says 2 comments, the group posts listing says comment_count 0, and the comments command says 0 returned. One of the two metadata surfaces is wrong, and only the device pass in Item 4 settles which. Until it runs, the register lead should read as a count conflict, not as 2 known comments.
2. An open group named Rochester Police Department, new surface in this round. Documented (capture file 08): group ID 129725647158365, OPEN, 3,000 members, no description. It is not the department page. In group searches for Lipskis returned 0 posts, so it is a clean negative at search depth, and it is a name collision worth one line in any future page search so the group is not mistaken for the page.
3. The reply layer is now sized and dated across three rounds with no change. Documented: the Leaks thread has had no new top level activity since May 8, 2025, and the Ledger thread none since December 7, 2026. If the device pass runs once and captures all 41 replies with names, the Facebook reply layer for this case is closed in a single session. That session is the only Facebook work this lane still recommends.
4. No breadcrumb in this round touches the night of July 25, 2013, the scene, or any person in the paper beyond what Rounds 6 and 12 already held.

## Exclusions

Items read or returned in this round that were judged not relevant at all. None of these was filed as a capture. Borderline material was kept and is labeled borderline in metadata.tsv; only clear non relevance is listed here.

1. Rochester Police Department named group, cold case query, post of November 4, 2026 (post_id 4343330285797859, group 129725647158365). Source: groups posts search. Content in substance: a short plea for help for the poster's family, no case, no name, no place. Why not relevant: no connection to the victim, the night, any agency action, any tip, or the public record of this investigation. A search relevance match on the words cold case only.
2. Rochester Police Department named group, cold case query, post of July 14, 2024 (post_id 3386212814842949, group 129725647158365). Source: groups posts search. Content: empty post body, 1 reaction, 1 comment not opened because the post itself carries nothing. Why not relevant: no text, no case reference, nothing to bear on any part of this case.
3. The 19 other case comments on the American Dread post. Source: post comments read, post_id 122167268558990867. They name other unsolved cases (among them cases in Bloomington, Decatur, Springfield, and Hannibal, as shown in the comment text). Why not relevant: they concern other victims and other investigations, assert nothing about this case, and are recorded inside capture file 05 as a count and a summary only, not filed as separate captures. The thread itself was kept as borderline because its one case comment is relevant.
4. Group search discovery noise. Source: groups search returns in this round. Names: Menomonee Falls Community and Crime Network, Athens (IL) Mom's, Sangamon County Person Centered Political Home, Rochester Illinois Band, and the Sangamon County SO Reunion Patrol group. Why not relevant: none is a target page, a target group, or a surface with any case content; they matched on single words (Menard, Sangamon, Rochester) only. The reunion group is noted in Round 12 as well and carries no case post in any search run.
5. Podcasters group posts listing, the non case posts returned beside the announcement. Source: groups posts listing, group 13344770373, query Notorious Escapades. In substance: the host's show link posts of February 22, February 26, and August 30, 2025, her January 28, 2025 guest solicitation post, and group welcome and discussion posts by others. Why not relevant as new captures: the guest solicitation thread was already read in full and filed in Round 12 (Lane CF, CF 4) with no case content, and the show link posts carry no case text at all. The November 2, 2026 welcome post in the same listing is the exception: it is relevant as the source of the Notorious Escapades mention ID, and it is recorded in capture files 06 and 07 for that reason only.

## Captures index

metadata.tsv in this folder lists all 9 capture files with file name, source, capture datetime (America/Chicago), title as shown, bytes, sha256, and a relevance note for each. Capture files: 01-springfield-leaks-post.json, 02-springfield-leaks-comments.json, 03-midwest-crime-ledger-post.json, 04-midwest-crime-ledger-comments.json, 05-american-dread-post-and-comments.json, 06-podcasters-group-announcement.json, 07-notorious-escapades-profile-attempt.json, 08-agency-pages-attempts.json, 09-widened-routes.json.

## Lane E bottom line

Round 14 re-read every target at the deepest depth the CLI reaches, and then ran a second route on every failure before walling it, and the picture did not move: the same posts, the same top level comments, the same counts, and the same two hard walls, replies and commenter names, which only a live device browser session can pass. Two small things are genuinely new: a metadata count conflict on the Podcasters announcement (2 against 0) that the device pass can settle in one screenshot, and an open group that shares the Rochester Police Department name and holds no case post. Everything else the register asked for in leads 1 to 6 is either captured at top level in this folder or written above as an exact device pass, item by item, with the URLs, comment IDs, and reply counts the browser session needs.
