# Lane F Report: Podcast Platforms, archive.today, Named Search Engines

Round 14, Lipskis murder investigation, Atlas Gate Publishing. Run December 10, 2026 (America/Chicago). Lane F only. Nothing was sent, no account was created, no login was used, nothing was spent, no one was contacted, nothing was posted or commented anywhere. Public pages only. The tipster material folder was never opened.

Labels used: Documented (read in a captured payload in this lane), Reported (stated by a search result snippet or a prior lane, not re-read in full here), Alleged in a source, Not found (route run, item absent).

Held identifiers used, all from prior lanes (rounds 6 and 12, lanes AT and CI): Spotify episode 55 ID 43W7DDSi29Se8EDlgLbpTc; Spotify for Creators episode 55 slug e2uakoh; episode 102 slug e3tmm5n; Castbox channel id5712429; Prez Unfiltered YouTube channel UCEP5qyLqRRLQC6xH74oHHQw; Crime Stoppers notice in its Archives and Newsroom URL forms; giglio-bradylist.com profile URL for Andrew James Henton; State Journal Register August 4, 2014 article URL; WCIA June 29, 2016 case page and amp form; two Legacy.com obituary IDs (18358312 and 32233755); Rochester Police Department page at rochester.illinois.gov/police and the older rochesterilpolice.com domain named as the department site in directory listings; spearpoint.us.

## 1. Podcast layer

### 1(a) Spotify

Captured:
- spotify-ep55.html (190,045 bytes): open.spotify.com episode 55 page payload. Documented: the payload is the generic web player shell (title as served: Spotify Web Player). It carries no readable comment text, no rating figure, and no episode description text in the public payload.
- spotify-ep102.html (189,901 bytes): open.spotify.com episode page for episode 102. The episode ID 2WEF52GQGfwAGZVO7DV03a was recovered in this lane from the embedded episode data on the Spotify for Creators pages (the spotifyUrl field nearest the episode 102 title). Same shell result as episode 55.
- spotify-show.html (189,890 bytes): open.spotify.com show page payload (show ID 5p1bIRZeCnKNwh5ROri529, as held in prior lane files). Same shell result; no rating figure in the public payload.
- spotify-creators-ep55.html (246,160 bytes): Documented. Title as shown: "# 55 Norma Lipskis by Notorious Escapades". Description as served: "I sit down with Chief Tim Sommers who was first on scene for Norma's case." Date February 2, 2025, length 58:09 (the date and length are Reported from search snippets of this same page; the description was read in the captured payload).
- spotify-creators-ep102.html (246,750 bytes): Documented. Title as shown: "#102 It's the most wonderful time of the year. by Notorious Escapades". Description as served: "I talk about updates on Norma's case and crime statistics for the holidays."

Walled:
- Spotify episode comments and the show rating display. Wall: Spotify serves episode comments only inside its app and logged in player; the public web payloads captured here contain no comment section and no rating number. This matches prior lanes AT and CI, which also could not read Spotify comments. DEVICE PASS: (1) On a phone or tablet with the Spotify app installed and signed in, open the show Notorious Escapades. (2) Open episode 55, "# 55 Norma Lipskis". (3) Scroll to the comments or Q and A section under the episode and screenshot every comment in full, with commenter display names and dates. (4) Note the star rating and rating count shown on the show page and screenshot it. (5) Repeat steps 2 to 3 for episode 102. (6) Save the screenshots into this lane folder and add rows to metadata.tsv.

Ratings in hand for the show (none from Spotify itself):
- Reported, Rephonic search snippet, crawl about 19 days before this run: Rating 4.7 out of 5 from 48 ratings. Prior lane AT recorded 4.6 out of 5 from 44 ratings from a Rephonic crawl dated about November 21, 2026. The change (44 to 48 ratings, 4.6 to 4.7) is small and consistent with four new ratings since late November. Label: Reported, two dated snapshots, not a Spotify served figure.
- Reported, Radar (radar.particle.pro) search snippet: listener ratings 5.0 out of 5 from 2 ratings, labeled Apple 5.0 with 2 ratings; reach figures 2 subscribers and 63 plays, which match the Castbox figures below and appear to be Castbox sourced. This conflicts in scale with the Rephonic aggregate; both are aggregator figures and neither is a platform served rating. Kept as reported only.
- The one written review text reachable in prior lanes stands unchanged: a general praise review from June 2024 on Apple Podcasts (also surfaced by Reason.fm), which predates episode 55 and says nothing about the case. No new written review about the case was found on any route in this lane. Label: Documented negative for this lane's routes.

### 1(b) Castbox

Captured:
- castbox-channel.html (51,381 bytes): Documented from the embedded channel data in the payload. Channel comment_count: 0. Show totals as served in the embedded data: episode_count 100, play_count 64, sub_count 2. Episode 102 entry in the same data: eid 1032742965, comment_count 0, play_count 1, like_count 0, download_count 1, release December 6, 2026. The comment list in the payload is an empty list. A browser text fetch of the same channel (crawl dated October 27, 2026) shows "Subscribed: 2 Played: 62" and a Comments heading with no comments under it.
- castbox-channel-amp.html (28,488 bytes): amp form of the channel; carries the episode level listing and the episode URL pattern (episode slug, id5712429, eid). The only case bearing entry on the amp first page is episode 102, quoted above.
- castbox-ep102.html (5,877 bytes): the direct episode page URL built from the amp pattern returned only the generic Castbox app shell, no episode data. Kept as the episode level route record; the episode 102 comment count of 0 rests on the channel payload, not on this shell.
- castbox-search-norma-lipskis.html (13,966 bytes): Castbox internal search route for the victim name returned the generic app shell. No results readable.

Not found:
- A Castbox episode 55 page and its own comment block. Routes tried and widened: channel page (embeds only the five newest episodes), amp channel page (same first page), amp page with a skip parameter (ignored, same first page returned, captured as castbox-channel-amp-skip50.html), Castbox internal search for the victim name (app shell), and a web search restricted to castbox.fm for the show and the victim name (no episode 55 Castbox URL indexed; the only Castbox hit was a category listing page). Because the channel level comment_count is 0 and every episode entry the channel payload does serve shows comment_count 0, the documented position is: no Castbox comments exist at channel level, and no comment text for episode 55 was found on any Castbox route. The episode 55 eid remains unrecovered, so a direct episode 55 Castbox capture is still open for a device pass: (1) Open castbox.fm/channel/id5712429 in a real browser. (2) Scroll the episode list back to February 2025 and open "# 55 Norma Lipskis". (3) Copy the episode URL (it ends with the eid) and screenshot the page including any comments section. (4) Save into this folder and add a metadata row.

### 1(c) Prez Unfiltered YouTube community tab

Captured:
- prez-unfiltered-community.html (1,112,749 bytes): the community tab payload for channel UCEP5qyLqRRLQC6xH74oHHQw, the channel held in lane CI as the YouTube home of the Springfield Unsolved Lipskis video (July 21, 2026). Documented: the payload contains 14 community posts. Every post text was extracted and read. None names the victim, the case, Rochester, or unsolved cases; the posts are general entertainment and relationship talk from the channel. The single occurrence of the word Norma in the raw payload sits inside a YouTube interface string, not in any post.
- Not found: any case related community post, on the loaded first page of the tab. Widening note: YouTube serves older community posts only on scroll, which a payload download cannot do. DEVICE PASS for the remainder: (1) Open youtube.com/channel/UCEP5qyLqRRLQC6xH74oHHQw/community in a real browser. (2) Scroll to the bottom of the tab so all posts load. (3) Use find on page for Lipskis, Norma, Rochester, and unsolved. (4) Screenshot any hit in full; if there are no hits, screenshot the bottom of the fully scrolled tab as the negative record. (5) Save into this folder and add metadata rows.
- Handle caution, Documented: a different YouTube handle, @PrezUnfiltered, belongs to an unrelated talk show (Girl Talk With Prez) and surfaced in search results for this channel name. It is not the held channel. The held channel is identified by its channel ID above, per lane CI. The unrelated channel was not followed further; see Exclusions.

### 1(d) Directory searches: Goodpods, Rephonic, iVoox, Podchaser, Podcast Index

Goodpods:
- Captured goodpods-search-notorious-escapades.html (1,870 bytes): a "Just a moment" bot check page. Walled.
- Widened route: search for the episode title, goodpods-search-ep55.html: zero byte download failure. Walled on both spellings.
- DEVICE PASS: (1) Open goodpods.com in a real browser and pass the bot check. (2) Search "Notorious Escapades" and open the show page. (3) Record the rating, the review count, and the full text of any review, then search "Norma Lipskis" inside Goodpods. (4) Screenshot the show page and any episode 55 page. (5) Save into this folder and add metadata rows.

Rephonic:
- Captured rephonic-notorious-escapades.html (3,312 bytes): a "Just a moment" bot check page. Walled on direct download.
- Data recovered by widening to the search snippet of the same page (Reported, above): rating 4.7 out of 5 from 48 ratings, 100 episodes, latest episode December 6, 2026. Rephonic states in its own snippet text that detailed listener, subscriber, and review data sits behind an account upgrade. No account was created, per the walls.
- DEVICE PASS (public part only): (1) Open rephonic.com/podcasts/notorious-escapades in a real browser and pass the bot check. (2) Screenshot the public rating, review count, and any public review text. (3) Do not create an account. (4) Save into this folder and add metadata rows.

iVoox:
- Captured ivoox-search-notorious-escapades.html (80,237 bytes): the search URL form returned an iVoox page whose title states the page does not exist. Widened route, ivoox-show-search2.html (7,983 bytes): the podcasts tab search form returned the iVoox home page, no results readable. Both kept as route records.
- Reported: the show is present on iVoox. A prior search result in this lane's work returned a real iVoox episode page for the show ("Welcome Phillip", January 20, 2025, with 0 likes and 0 comments shown). No iVoox page for episode 55 was found: a dedicated web search for iVoox with the show name and the victim name returned no iVoox episode 55 result.
- DEVICE PASS: (1) Open ivoox.com and search "Notorious Escapades". (2) Open the show page and scroll to the February 2025 episodes. (3) Open the Norma Lipskis episode if listed and screenshot it with any comments. (4) Save into this folder and add metadata rows.

Podchaser:
- Captured podchaser-search-notorious-escapades.html (319,535 bytes) and, widened to the episode level, podchaser-search-ep55.html (336,292 bytes). Documented: both payloads are the Podchaser search shell; neither payload contains the show name in readable result text (results render by script). No rating, review count, or review text for the show could be read from the captured payloads. Prior lane CI also worked Podchaser by search only.
- DEVICE PASS: (1) Open podchaser.com in a real browser, search "Notorious Escapades", and open the show page. (2) Record the rating and review count and screenshot any written reviews. (3) Open the episode 55 page if listed and screenshot it. (4) Save into this folder and add metadata rows.

Podcast Index:
- Captured podcastindex-podcast-search.html (5,320 bytes): a "Just a moment" bot check page on the alternate search route. The first route (podcastindex.org/search) returned a zero byte download, recorded in metadata as FAILED. Walled on both routes. Podcast Index full search also normally requires an account key for its API; no account was created.
- DEVICE PASS: (1) Open podcastindex.org in a real browser and pass the bot check. (2) Search "Notorious Escapades" and open the show entry. (3) Screenshot the entry, including its episode list entry for episode 55. (4) Save into this folder and add metadata rows.

Widening beyond the five named directories, run in this lane: Radar (radar.particle.pro) and Reason.fm figures were pulled from search snippets (Radar capture itself returned a Vercel security checkpoint page, radar-particle-notorious-escapades.html, 25,206 bytes, Walled; its snippet figures are Reported above). Ivy.fm and Listen Notes listings for the show were already held by prior lanes and showed no case comments there.

## 2. archive.today URL histories (register lead 10)

Method: for each target, a direct download of the archive.ph /newest/ form was attempted and captured. Every attempt returned the same archive.ph captcha wall page (about 59,162 to 59,165 bytes each, title "archive.ph", captcha markers in the payload). Two mirror attempts by browser text fetch (archive.today for spearpoint.us; archive.li for the giglio-bradylist.com profile) failed at the network layer with no page returned. No history loaded for any target in this lane. Label for every target below: Walled, not Not found. A walled route proves nothing about whether snapshots exist.

Per target (target relevance, then capture file):
1. Crime Stoppers notice, Archives form (https://www.cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis). The standing public tip notice for the victim case. Capture: archive-ph-cashfortips-archives.html.
2. Crime Stoppers notice, Newsroom form (https://www.cashfortips.us/Newsroom/seeking-information-about-2013-death-of-norma-lipskis). Second URL form of the same notice, held in lane files. Capture: archive-ph-cashfortips-newsroom.html.
3. giglio-bradylist.com profile for Andrew James Henton (https://giglio-bradylist.com/individual/andrew-james-henton). A person named in the case paper; the profile claim was already graded by lane C as a reader tip reading of a standard form page, with the page itself 403 blocked there. Capture: archive-ph-giglio-henton.html.
4. State Journal Register, August 4, 2014, "Police pursuing leads in Rochester" (sj-r.com story URL held in lane A). The people of interest report; the earliest press record of the investigation going public. Capture: archive-ph-sjr-2014.html.
5. WCIA, June 29, 2016 case page (https://www.wcia.com/news/cold-case-of-murder-reopened/). The 2016 reopening report and reward coverage. Capture: archive-ph-wcia-2016.html.
6. WCIA amp form (https://www.wcia.com/news/cold-case-of-murder-reopened/amp/). Same report, amp form; a staging domain amp copy is already held by lane A. Capture: archive-ph-wcia-2016-amp.html.
7. Legacy.com obituary, main (id 18358312). The victim obituary as published July 30, 2013 in the State Journal Register. Capture: archive-ph-legacy-main.html.
8. Legacy.com death notice (id 32233755). The short July 29, 2013 notice. Capture: archive-ph-legacy-notice.html.
9. Spotify episode 55 page (open.spotify.com/episode/43W7DDSi29Se8EDlgLbpTc). History would show whether the episode page, its description, or its artwork changed after February 2, 2025. Capture: archive-ph-spotify-ep55.html.
10. Rochester Police Department page (http://rochester.illinois.gov/police). The responding agency page; history would bear on roster and chief presentation over time. Capture: archive-ph-rochester-pd.html.
11. Rochester Police Department old domain (http://rochesterilpolice.com/). Named as the department official site in directory listings; this is the closest held candidate for the older police beat and roster pages. Capture: archive-ph-rochester-pd-oldsite.html. Note: no distinct held URL for a page titled police beat was found in the lane files searched; if the parent holds one, it should be added to this list on the device pass.
12. spearpoint.us (https://spearpoint.us/). The training company site of a person named in the case paper; history would bear on the team biography as it stood over time. Capture: archive-ph-spearpoint.html.

DEVICE PASS, one entry covering each walled URL above (steps are identical per URL; run once per target):
(1) On a real device browser, go to archive.ph. (2) In the archive.ph search box, paste the target URL exactly as listed above and submit; if a captcha appears, complete it as a human user. (3) On the results page, note the earliest and latest snapshot dates and the total snapshot count; screenshot the full results list. (4) Open the earliest snapshot and the latest snapshot and screenshot each. (5) If archive.ph returns nothing, repeat steps 1 to 4 on the mirrors archive.today, archive.li, and archive.md. (6) Save all screenshots into this lane folder with the target slug in the file name and add one metadata row per screenshot. Priority order if time is short: targets 1, 4, 3, 9, 12, then the rest.

## 3. Named search engines (register lead 15)

### Mojeek

All four hand run queries were attempted by direct download and all four returned the Mojeek captcha page (5,371 to 5,391 bytes each, title "Captcha"): mojeek-norma-lipskis.html ("Norma Lipskis"), mojeek-lipskis-rochester-il.html ("Lipskis Rochester Illinois"), mojeek-andrew-henton-rochester.html ("Andrew Henton Rochester"), mojeek-notorious-escapades-norma.html ("Notorious Escapades Norma Lipskis"). A browser text fetch of the first query was rejected with HTTP 403 and was not retried through any other route, per instruction. Label: Walled for all four queries. No Mojeek hit list is in hand; nothing about Mojeek coverage can be stated either way.
DEVICE PASS: (1) Open mojeek.com in a real browser. (2) Run each of the four queries above exactly as written, completing any captcha as a human user. (3) Screenshot the full first results page for each query. (4) Open any hit that names the victim, Rochester, or the show and screenshot it. (5) Save into this folder and add metadata rows.

### Google Books

- Captured google-books-norma-lipskis.html (3,267 bytes) and google-books-lipskis-rochester.html (3,279 bytes): both are small redirect shells from books.google.com, with no result text. A browser text fetch of the first query failed with HTTP 429 (rate limit) and was not retried.
- Widened route: google-books-search-alt.html (95,075 bytes), the Google web search books tab form for "Norma Lipskis". Documented: the captured page contains no occurrence of the victim surname in its readable text; it is a script driven results shell. Label: Not found on this route, with the caveat that the shell cannot prove a true zero.
- Position: no Google Books hit for the victim name or for her surname with Rochester is in hand from any route. A true negative needs the device pass: (1) Open books.google.com in a real browser. (2) Search "Norma Lipskis", then "Lipskis Rochester". (3) Screenshot each results page in full, including any "no results" statement. (4) Save into this folder and add metadata rows.

## 4. Ratings, reviews, and comments newly in hand

- Rephonic aggregate, Reported: 4.7 out of 5 from 48 ratings (crawl about 19 days before this run), up from 4.6 from 44 in the November 21, 2026 crawl held by lane AT.
- Radar aggregate, Reported: 5.0 out of 5 from 2 ratings, labeled Apple; reach 2 subscribers, 63 plays.
- Castbox, Documented: channel comment_count 0; episode 102 comment_count 0, play_count 1, like_count 0; channel play_count 64, sub_count 2, episode_count 100.
- Prez Unfiltered community tab, Documented: 14 posts loaded, zero case related.
- No new written review, and no comment about the case, was found on any platform or directory route in this lane. No comment anywhere in this lane's captures accuses any person or claims firsthand knowledge of the crime.

## 5. New breadcrumbs

1. Episode 102's open Spotify episode ID (2WEF52GQGfwAGZVO7DV03a) is now recovered and its page captured; prior lanes held only the Creators slug for episode 102.
2. The Castbox channel payload now in hand is fresher than the October 27, 2026 crawl held before: it shows episode_count 100 (was 98 episodes listed) and play_count 64 (was 62 played), and it fixes episode 102's Castbox eid (1032742965) and its zero comment count directly from platform data.
3. The rating movement (44 to 48 ratings between late November and this run) brackets new listener activity in the same window as episode 102 (December 6, 2026) and the two Prez Unfiltered video comments dated December 8 and 9, 2026 held by lane CI. Reported as a timing observation only; no source ties the new ratings to the case episodes.
4. The Prez Unfiltered community tab negative is new: lane CI recorded the tab as not reachable (register item T7). This lane's payload capture closes the first page of the tab; only the scroll depth remainder is left for the device pass in section 1(c).

## 6. Exclusions (auditable; not filed as captures)

- Girl Talk With Prez, YouTube handle @PrezUnfiltered: an unrelated talk show that collides with the held channel name in search results. Not the channel that carried the victim video (held channel ID UCEP5qyLqRRLQC6xH74oHHQw). Excluded as not relevant: no case content, different channel, name collision only.
- Mordechai Weiss: Mordy4Prez Unfiltered (podcast.app result): a different person and show surfaced by the words Prez and Unfiltered. No case connection. Excluded as not relevant.
- The Escape Pod and The Escape Pod Cast (Rephonic search results): different shows surfaced by the word Escapades sounding search. No case connection. Excluded as not relevant.
- Canadian Crimes and Capers: A Rogue's Gallery of Notorious Escapades (Goodreads result): a 2006 book whose title contains the show name as a common phrase. No connection to the victim, Rochester, or the podcast. Excluded as not relevant; also the reason a bare title phrase search cannot be treated as a show hit.
- The 14 Prez Unfiltered community posts themselves: read in full inside the captured tab payload and kept there as the negative record, but not filed as separate items. They are general entertainment posts with no bearing on the victim, the scene, the people in the paper, the agencies, or the tips.

## 7. Wall summary for the parent

Live browser (device) work still needed, in priority order: archive.today histories for the 12 targets in section 2 (one pass, identical steps); Mojeek four queries; Google Books two queries; Spotify in app comments and rating for episodes 55 and 102; Castbox episode 55 page via a scrolling browser; Goodpods, Podchaser, and Podcast Index show pages; Rephonic public page screenshot; iVoox show page scroll to February 2025; Prez Unfiltered community tab full scroll. No other lane work is blocked on this lane.
