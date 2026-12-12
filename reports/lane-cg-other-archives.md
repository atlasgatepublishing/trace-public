# Lane CG: The Other Archives (archive.today and Common Crawl)

Investigation: homicide of Norma J. Lipskis, Rochester, Illinois, July 25, 2013.
Lane run: December 9 to 10, 2026 (CST). Round 12, The Back Rooms.
Evidence folder: `evidence/` beside this file. Raw Common Crawl index responses are in
`evidence/cc-index/` (one JSON file per query cell), payloads in `evidence/cc-payloads/`,
query logs in `evidence/cc-query-log*.txt`, the consolidated harvest in
`evidence/cc-harvest-summary.txt`, and the archive.today material in `evidence/archive-today/`.

Labels used: documented (in a saved index response or WARC payload), reported (a source
states it), alleged in a source, not found (searched, with the search stated), analysis.

Capture standard (Terry's order, December 9, 2026) applied: every finding below rests on a
file held in `evidence/` as itself: a raw Common Crawl index JSON response, or a WARC
record downloaded byte for byte from data.commoncrawl.org. Text extracted from those files
in this report is an index to them, not the proof. Anything obtained only by text fetch or
search is listed in the TEXT ONLY, NOT CAPTURED register in Section 7 and supports no
finding. The tipster is not named or quoted anywhere in this lane.

## Headline findings

1. **Documented, new to the investigation:** Common Crawl holds the Crime Stoppers
   Lipskis notice **19 months earlier than the Wayback Machine's first capture of it.**
   CC captured the Newsroom form on **January 20, 2018** and the Archives form on
   **January 24, 2018**. Lane BU/Lane H hold the Wayback first capture of the Archives
   form on August 21, 2019, and **zero** Wayback captures of the Newsroom form at any
   date. Both 2018 payloads were downloaded and are held as WARC records
   (`cc-payloads/newsroom-notice-20180120.warc.gz`,
   `cc-payloads/archives-notice-20180124.warc.gz`). The notice body is word identical
   across the 2018 Newsroom form, the 2018 Archives form, and the 2022 duplicate
   variants (diff in Section 3).
2. **Documented, new era depth:** Common Crawl holds the Rochester Police Department's
   July 2013 Police Beat page from **December 6, 2013**, five months after the homicide
   and 21 months before the September 6, 2015 capture Lane BU downloaded from the
   Wayback Machine. The 6 Willimantic entry in the December 2013 CC capture is word
   identical to the entry in BU's 2015 Wayback capture (diff in Section 3). CC holds
   50 captures of that page, December 6, 2013 to January 22, 2018.
3. **Documented:** CC holds the RPD Duty Roster from **December 7, 2013** (54 captures
   to October 26, 2016) and the Who We Are page from **December 12, 2013** (55 captures
   to January 19, 2017). The December 7, 2013 roster already lists "Officer Andrew
   Henton 2013 -" (open ended), the same entry BU found in the July 25, 2014 Wayback
   capture. The March 8, 2014 Who We Are capture carries the same Henton biography
   text BU found in the July 25, 2014 Wayback capture. No content difference in either
   passage; the value is the earlier era date. Neither page shows any duty assignment
   for July 25, 2013, and this lane makes no such claim.
4. **Documented negative, scoped:** the SJ-R August 4, 2014 article URL, the WCIA
   digital-stage URL, the giglio-bradylist.com Henton profile, the Spotify episode 55
   page, the Legacy obituary URLs, and the dated "RPD Welcomes Officer Henton" URL
   returned **no Common Crawl capture in any collection that returned a valid answer**
   (per target counts in Section 5). This matches Lane BU's Wayback negatives for the
   same URLs and extends them to a second, independent archive. Error cells (the index
   server returned 502/504 under load) are counted separately in Section 5 and are
   **not** negatives.
5. **archive.today: UNRESOLVED, not negative.** Every live archive.today mirror
   (archive.ph, archive.is, archive.li, archive.vn, and archive.today/archive.md/
   archive.fo by redirect) served this lane's client a CAPTCHA security check before
   any snapshot data. archive.ec is a parked domain, not a mirror. No archive.today
   query returned data, so this lane states no archive.today positive or negative for
   any case URL. Closing this class needs a live browser (Section 8).

## 1. Target and query matrix

Target list built from `00-master-report.md`, Round 10 Lane BU
(`lane-bu-wayback.md` and its CDX evidence), Lane CB's novelty ledger corpus, and a
full URL grep of the investigation tree. The working list as queried is saved as
`evidence/cc-targets.txt`; the patterns actually run, with per pattern results, are in
`evidence/cc-harvest-summary.txt`.

Common Crawl method: the public index API
(`https://index.commoncrawl.org/<collection>-index?url=<pattern>&output=json`),
130 collections on the server (CC-MAIN-2008-2009 through CC-MAIN-2026-47, list saved
as `evidence/cc-collinfo.json`). Two query forms:

* **Domain wildcard** (`matchType=domain`): cashfortips.us (all 130 collections),
  spearpoint.us (98 of 130 collections; see Section 6 for the gap).
* **Prefix/exact patterns** (`url=<pattern>*`): run across all 130 collections for
  Tier 1 targets, and across a 41 collection spread for the rest. The spread is every
  2013, 2014, 2015 and 2016 collection, the last collection of each year 2017 to
  2026, plus CC-MAIN-2025-51 and CC-MAIN-2026-47. A 404 from the index API is a valid
  "no captures in this collection" answer; a 502/504/000 is a server error and is
  never counted as a negative. Errored cells were retried in two further passes
  (`cc-query-log-retry.txt`, `cc-query-log5.txt`); the counts in Section 5 are final
  states after retries.

Patterns run (http/https and www/non-www forms as listed; trailing `*` is the prefix
operator):

| # | Pattern | Collections |
|---|---|---|
| 1 | www.sj-r.com/story/news/crime/2014/08/04/police-pursuing-leads-in-rochester/36740671007* | 130 |
| 2 | sj-r.com/story/news/crime/2014/08/04/police-pursuing-leads-in-rochester/36740671007* | 130 |
| 3 | digital-stage.wcia.com/news/cold-case-of-murder-reopened* (covers the /amp/ form) | 130 |
| 4 | www.wcia.com/news/cold-case-of-murder-reopened* | 50 |
| 5 | www.cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis* | 41 spread + domain |
| 6 | cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis* | 41 spread + domain |
| 7 | www.cashfortips.us/Newsroom/seeking-information-about-2013-death-of-norma-lipskis* | 41 spread + domain |
| 8 | giglio-bradylist.com/individual/andrew-james-henton* | 41 spread |
| 9 | giglio-bradylist.com/individual/andrew-james-%20henton* | 41 spread |
| 10 | www.giglio-bradylist.com/individual/andrew-james-henton* | 41 spread |
| 11 | open.spotify.com/episode/43W7DDSi29Se8EDlgLbpTc* | 41 spread |
| 12 | podcasters.spotify.com/pod/show/notoriousescapades/episodes/55-Norma-Lipskis-e2uakoh* | 41 spread |
| 13 | anchor.fm/s/ecfad628/podcast/rss* | 41 spread |
| 14 | sangamonil.gov/departments/s-z/sheriff/cold-cases* | 41 spread |
| 15 | www.sangamonil.gov/departments/s-z/sheriff/cold-cases* | 41 spread |
| 16 | www.legacy.com/us/obituaries/sj-r/name/norma-lipskis-obituary?id=18358312* | 41 spread |
| 17 | www.legacy.com/us/obituaries/sj-r/name/eugene-lipskis-obituary?id=32494777* | 41 spread |
| 18 | rochesterilpolice.com/july-2013-police-beat* | 41 spread |
| 19 | rochesterilpolice.com/duty-roster* | 41 spread |
| 20 | rochesterilpolice.com/who-we-are* | 41 spread |
| 21 | rochesterilpolice.com/2013/05/18/rpd-welcomes-officer-henton* | 41 spread |
| 22 | rochesterilpolice.com/{january, february-and-march, june, august, september, october-and-november, december}-2013-police-beat* (7 patterns) | 41 spread |
| 23 | cashfortips.us (domain wildcard) | 130 |
| 24 | spearpoint.us (domain wildcard) | 98 |

Targets from the mandate that were **not** reached with a completed query (server
degradation and time; exact queries owed are listed as the worklist in Section 6):
rochesteril.org domain wildcard; sangamoncounty-sheriff.com and
sheriff.co.sangamon.il.us domain wildcards; spearpointtactics.com domain wildcard;
therochesterstation.com domain wildcard; the Tier 2 pattern set in
`evidence/cc-targets.txt` beyond the patterns above (WCIA digital-release form and
crime-stoppers-2015 page, Legacy ID 32233755 and the pid form for Eugene, Apple
Podcasts, Castbox, Ivy, Reason, Listen Notes episode pages, creators.spotify.com
profile, anchor.fm play URL, rochester.illinois.gov/police, Housecreep, Unmask, the
Lee Enterprises unsolved-crimes collection, the Facebook post/page URLs,
sangamonsun.com Willimantic items, and the cashfortips.us Cold Cases index and
program-page prefixes as standalone patterns; the index and program pages were
however covered inside the cashfortips.us domain wildcard returns).

## 2. Era coverage statement (required by the era instruction)

Eras as ordered: July to December 2013; the 2014 people of interest era; the 2016
Crime Stoppers program era; anniversary years 2018, 2023, 2025; the podcast era
2025 to 2026. What this lane's held material actually covers, era by era:

| Era | Held in this lane | Not reached |
|---|---|---|
| Jul to Dec 2013 | RPD July 2013 Police Beat (first CC capture Dec 6, 2013), Duty Roster (Dec 7, 2013), Who We Are (Dec 12, 2013), the other seven 2013 Police Beat posts (captures beginning in the Dec 2013 crawl, CC-MAIN-2013-48). | No capture of any case page dated July to November 2013 exists in the CC material obtained. Crime Stoppers (notice not yet published), SJ-R 2013 coverage (never a target URL in the corpus), sheriff 2013 pages (domain queries not run, Section 6). archive.today: all eras unreached (CAPTCHA). |
| 2014 | RPD beat, roster and Who We Are captures through 2014 (beat: Apr, Jul, Aug, Oct, Nov, Dec 2014 captures). | The August 4, 2014 SJ-R article itself: not found in CC (Section 5) or Wayback (Lane BU). No CC capture of any SJ-R version, so no 2014 comment layer is held from either archive class in this lane. |
| 2016 program era | cashfortips.us homepage only: CC crawled the root on Jul 1, Aug 24 and 27, Oct 25, and Dec 6, 2016 (documented in the domain returns). The Lipskis notice and the Cold Cases index were **not** captured by CC in any 2016 collection. | The notice as it stood in 2016 is not held from CC. (The Wayback Machine's earliest notice capture is Aug 21, 2019 per Lane H, so the 2016 era version of the notice is not held by the investigation from any archive class this lane or BU checked.) |
| 2017 to 2018 (2018 anniversary) | Cold Cases index as of **Apr 26, 2017** and Jun 26, 2017, listing the Lipskis notice (payload held for Apr 26, 2017). Notice itself: Newsroom form Jan 20, 2018; Archives form Jan 24, 2018; both forms again Dec 15, 2018. RPD July beat last CC capture Jan 22, 2018. | Nothing case specific dated 2017 for SJ-R, WCIA or the sheriff. |
| 2023 (10th anniversary) | Notice captures Sep 30, 2023 (Archives form). Sangamon County cold cases page: no CC capture before Feb 22, 2024 (Wayback holds it from Apr 7, 2023, per Lane BU). | No 2023 capture of the county cold cases page in CC. |
| 2025 | Notice captures Apr 24 and 29, Aug 5, Dec 13, 2025 (Archives form and the -5/-6 duplicates). | Podcast pages: no CC capture found (Section 5), so the podcast era version of the episode pages is not held from CC. |
| Podcast era 2025 to 2026 | Notice captures Mar 11 and May 20, 2026. | Spotify episode page, podcasters.spotify.com episode page, and the anchor.fm RSS feed: no CC capture in any validly answered spread collection. The RSS feed content itself is held by Round 10 Lane BS from the live feed, not from an archive. |

## 3. Findings with capture dates and diffs

### 3.1 Crime Stoppers, cashfortips.us (Common Crawl)

Documented: the domain wildcard across all 130 collections returned valid answers
for 121 collections (9 cells still in error after retries) and 20,172 index rows,
saved in `evidence/cc-index/domain-cashfortips_us-*.json`.

The Lipskis notice in CC, by form (all rows documented in the domain returns;
full row list in `evidence/cc-harvest-summary.txt`):

* **Archives form** (`/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis`):
  first CC capture **January 24, 2018** (CC-MAIN-2018-05), then Jul 17, 2018;
  Dec 15, 2018 (https); Jan 21, 2019; Aug 21, 2019; Jul 8, 2020; Apr 17, 2021;
  Jun 30, 2022; Sep 30, 2023; Jul 17, Oct 5, Nov 3, 2024; Apr 24, Aug 5, Dec 13,
  2025; Mar 11, May 20, 2026.
* **Newsroom form** (`/Newsroom/seeking-information-about-2013-death-of-norma-lipskis`):
  first CC capture **January 20, 2018** (CC-MAIN-2018-05), then Jul 16, 2018;
  Dec 15, 2018 (https). No later CC capture of the Newsroom form was found in the
  valid returns.
* **Duplicate variants** (`...-5` and `...-6`): first CC captures **June 30, 2022**,
  the same date Lane H documented for their first Wayback captures; further CC
  captures Oct 5, 2024, Apr 29, 2025, Aug 5, 2025, Mar 11, 2026.

Diff (documented, from held WARC payloads): the notice body, from the "Victim:
Norma Lipskis" line through the enhanced reward eligibility sentence, is **word
identical** in (a) the Newsroom form captured January 20, 2018, (b) the Archives
form captured January 24, 2018, and (c) the -5 duplicate captured June 30, 2022.
Payloads held: `cc-payloads/newsroom-notice-20180120.warc.gz`,
`cc-payloads/archives-notice-20180124.warc.gz`,
`cc-payloads/archives-notice-5-20220630.warc.gz`,
`cc-payloads/archives-notice-6-20220630.warc.gz` (the -5 and -6 payload bodies
also match each other). The 2018 Newsroom payload carries the notice's own date
line, "6 July 2016," and a view count of 1,441 as of January 20, 2018, a data
point no prior lane held. Page chrome (menus, view counts, the Archives form's
later HTTPS redirect) differs between captures; the notice text does not.

Versus Rounds 1 to 10: **genuinely new.** The investigation's earliest held copy
of the notice was the Wayback capture of August 21, 2019 (Lane H), and the
Newsroom form was a documented Wayback zero. CC moves the earliest held copy
back to January 2018 and supplies the Newsroom form. The text itself is not new;
it matches the notice as already held.

Documented, 2016 era: in the 2016 collections CC crawled only the cashfortips.us
root (July 1, August 24 and 27, October 25, December 6, 2016) and robots.txt. No
2016 CC capture of the notice, the Cold Cases index, or any interior page exists
in the valid returns. Documented, 2017: the Cold Cases index page was captured
April 26, 2017 and June 26, 2017; the April 26, 2017 payload is held
(`cc-payloads/cold-cases-index-20170426.warc.gz`) and lists "Seeking information
about 2013 death of Norma Lipskis" among the cold cases, with a thumbnail image.
The program pages (`cold-case-reward-program-extended`, Archives/News) were also
captured in the April and June 2017 crawls (index rows documented; payloads not
downloaded).

### 3.2 Rochester Police Department, rochesterilpolice.com (Common Crawl)

Documented, from the prefix returns on the 41 collection spread (hit collections
counted in Section 5; full rows in `cc-harvest-summary.txt`):

* **July 2013 Police Beat** (`/july-2013-police-beat`): 50 CC captures,
  **December 6, 2013 to January 22, 2018**.
  Diff (documented, from held payloads): the 6 Willimantic entry in the
  December 6, 2013 capture (`cc-payloads/rpd-july2013-beat-20131206.warc.gz`)
  and in the August 21, 2014 capture (`cc-payloads/rpd-july2013-beat-20140821.warc.gz`)
  is **word identical** to the entry Lane BU extracted from the Wayback
  September 6, 2015 capture (BU evidence
  `extract-july2013-beat-willimantic-entry.txt`, read directly for this diff):
  officers sent to 6 Willimantic on 07/25/13 at about 9:30 p.m.; subject declared
  dead at the scene; autopsy later showed homicide; "The Sangamon County Sheriff's
  Department is the lead agency conducting the investigation." Whole page digests
  differ between CC captures (site chrome changed over time); the entry text did
  not change between December 2013 and September 2015. Versus Rounds 1 to 10:
  the entry text is already held; the **December 2013 capture date is new** and
  puts the department's own account in held form five months after the event.
* **The other seven 2013 Police Beat posts** (January; February and March; June;
  August; September; October and November; December 2013): CC captures exist for
  every one, beginning in the December 2013 crawl (hit collections per pattern:
  21, 17, 21, 23, 25, 26, 22 of the spread). Payloads were not downloaded in this
  lane. BU keyword searched the Wayback copies and found no Lipskis, Willimantic
  or homicide mention outside the July post; this lane did not repeat that
  content search on the CC copies, and claims nothing about their text.
* **Duty Roster** (`/duty-roster`): 54 CC captures, **December 7, 2013 to
  October 26, 2016**. The December 7, 2013 payload is held
  (`cc-payloads/rpd-duty-roster-20131207.warc.gz`) and already lists "Officer
  Andrew Henton 2013 -" and "Officer Kaleb Johnson 2013 -", the same entries BU
  found in the July 25, 2014 Wayback capture. New as an era data point (the
  roster as it stood in December 2013); no content difference in those entries.
* **Who We Are** (`/who-we-are`): 55 CC captures, **December 12, 2013 to
  January 19, 2017**. The March 8, 2014 payload is held
  (`cc-payloads/rpd-who-we-are-20140308.warc.gz`); its Henton passage ("has
  served with the Rochester Police Department since May of 2013," SIUE criminal
  justice graduate of May 2013, Illinois State Police Academy 480 hour program)
  matches the passage BU found in the July 25, 2014 Wayback capture. No content
  difference in that passage; earlier capture date.
* **"RPD Welcomes Officer Henton" dated URL** (`/2013/05/18/rpd-welcomes-officer-henton/`):
  not found in CC (27 valid empty answers, 14 error cells, Section 5). Matches
  BU's Wayback result for that URL form (a single 302 to a Page Not Found page).

### 3.3 Sangamon County Sheriff cold cases page (Common Crawl)

Documented: CC holds the current county cold cases page
(`sangamonil.gov/departments/s-z/sheriff/cold-cases`) only at **February 22,
2024** and **November 15, 2026** (plus the www form of the same two captures).
No CC capture predates the Wayback Machine's April 7, 2023 first capture (Lane
BU). Not new; no era gain. Payloads were not downloaded; this lane claims
nothing about the page text in CC. The 2013 era sheriff domains
(sangamoncounty-sheriff.com, sheriff.co.sangamon.il.us) were not domain queried
in this lane (Section 6), so the CC position on the 2013 sheriff sites is
**not found by default of not searching**, and is stated that way, not as a
negative.

### 3.4 spearpoint.us (Common Crawl)

Documented negative, scoped: the domain wildcard returned valid empty answers
(no rows at all) for 96 collections, with 2 cells in error and 32 collections
never queried (the oldest, 2008 to 2016 era collections; the pass was stopped).
In every validly answered collection, CC holds **zero** spearpoint.us URLs.
Versus Lane BU: the Wayback Machine holds 14 root captures (parked pages,
2013 to 2025). CC simply never crawled the domain in the answered collections.
spearpointtactics.com was not queried (Section 6).

### 3.5 archive.today

No findings. The class is unresolved for the reason documented in
`evidence/archive-today/archive-today-access-log.md`: all live mirrors serve a
CAPTCHA challenge to this lane's client; archive.ec is a parked domain. The raw
responses are held in `evidence/archive-today/at-test-*.html`; they are captures
of the block page itself and prove only the block. Two web searches for indexed
archive.today snapshots of case URLs returned none (TEXT ONLY, Section 7). The
Memento Time Travel aggregator API returned an empty reply (a failed route, not
a negative).

## 4. What is genuinely new to the investigation from this lane

1. The Crime Stoppers notice held as of **January 2018** (both URL forms),
   19 months before the earliest Wayback copy, including the Newsroom form the
   Wayback Machine has never captured, and its January 20, 2018 view count of
   1,441. Documented.
2. The RPD July 2013 Police Beat held as of **December 6, 2013**, with the
   6 Willimantic entry proven stable from December 2013 through September 2015
   across two independent archives. Documented.
3. The RPD Duty Roster as of **December 7, 2013** and Who We Are as of
   **December 12, 2013 / March 8, 2014**, corroborating the Henton employment
   passages at earlier dates than the investigation previously held. Documented.
4. The Cold Cases index as of **April 26, 2017**, listing the Lipskis case.
   Documented.
5. A second archive's negatives for the SJ-R 2014 article, the WCIA stage URL,
   the Giglio Henton profile, the Spotify episode page, and the Legacy URLs
   (scoped in Section 5), matching Lane BU's Wayback negatives. Documented
   negatives.

## 5. Scoped negatives (Common Crawl)

"Valid empty" means the index API returned 404 (no captures) or a 200 with no
matching rows for that collection. "Error" means the final saved response is a
server error body (502/504/000/400) after retries; those cells are unresolved,
not negative. Collections are CC-MAIN index collections on
index.commoncrawl.org as listed in `evidence/cc-collinfo.json`.

| Query (exact form run) | Collections attempted | Valid empty | Hit collections | Error cells | Verdict |
|---|---|---|---|---|---|
| www.sj-r.com/story/news/crime/2014/08/04/police-pursuing-leads-in-rochester/36740671007* | 130 | 119 | 0 | 11 | Not found in CC in 119 collections |
| sj-r.com/story/news/crime/2014/08/04/police-pursuing-leads-in-rochester/36740671007* | 130 | 71 | 0 | 59 | Not found in CC in 71 collections; 59 cells unresolved |
| digital-stage.wcia.com/news/cold-case-of-murder-reopened* | 130 | 122 | 0 | 8 | Not found in CC in 122 collections |
| www.wcia.com/news/cold-case-of-murder-reopened* | 50 | 36 | 0 | 14 | Not found in CC in 36 collections |
| giglio-bradylist.com/individual/andrew-james-henton* | 41 | 20 | 0 | 21 | Not found in 20; 21 unresolved |
| giglio-bradylist.com/individual/andrew-james-%20henton* | 41 | 38 | 0 | 3 | Not found in 38 collections |
| www.giglio-bradylist.com/individual/andrew-james-henton* | 41 | 28 | 0 | 13 | Not found in 28 collections |
| open.spotify.com/episode/43W7DDSi29Se8EDlgLbpTc* | 41 | 36 | 0 | 5 | Not found in 36 collections |
| podcasters.spotify.com/pod/show/notoriousescapades/episodes/55-Norma-Lipskis-e2uakoh* | 41 | 23 | 0 | 18 | Not found in 23; 18 unresolved |
| anchor.fm/s/ecfad628/podcast/rss* | 41 | 32 | 0 | 9 | Not found in 32 collections |
| www.legacy.com/us/obituaries/sj-r/name/norma-lipskis-obituary?id=18358312* | 41 | 32 | 0 | 9 | Not found in 32 collections |
| www.legacy.com/us/obituaries/sj-r/name/eugene-lipskis-obituary?id=32494777* | 41 | 27 | 0 | 14 | Not found in 27 collections |
| rochesterilpolice.com/2013/05/18/rpd-welcomes-officer-henton* | 41 | 27 | 0 | 14 | Not found in 27 collections |
| spearpoint.us (domain wildcard) | 98 | 96 (zero rows) | 0 | 2 | No CC capture of the domain in 96 collections; 32 collections never queried |
| cashfortips.us Newsroom notice prefix (www form) | 41 | 24 | via domain returns (Section 3.1) | 17 | Prefix cells partly unresolved; the domain returns are the operative record |

archive.today scoped statement: queries were run against archive.ph, archive.is,
archive.li, archive.vn, archive.today, archive.md, archive.fo and archive.ec for
the test target in Section 3.5. Every live mirror returned a CAPTCHA page and no
data. **No negative is stated for archive.today for any URL.**

## 6. Coverage gaps and the exact worklist owed

The Common Crawl index server was severely degraded during this lane (typical
response about 10 seconds, roughly a quarter of cells returning 502/504 on first
passes). The following mandated queries were not completed. Each is stated
exactly so a later pass can run it as written:

1. Domain wildcards never run (130 collections each, `matchType=domain`):
   rochesteril.org; sangamoncounty-sheriff.com; sheriff.co.sangamon.il.us;
   spearpointtactics.com; therochesterstation.com; giglio-bradylist.com
   (deliberately not run as a wildcard: the domain is too large; the profile
   prefixes in Section 5 are the operative query).
   rochesterilpolice.com was covered by 13 prefix patterns instead of a wildcard.
2. spearpoint.us domain wildcard: 32 oldest collections (CC-MAIN-2008-2009
   through the 2016 collections) never answered; 2 cells in error.
3. Tier 2 patterns in `evidence/cc-targets.txt` not run at all: WCIA
   digital-release form and the crime-stoppers-2015 page; Legacy ID 32233755
   (Norma) and the Eugene pid form; Legacy non-www forms; Apple Podcasts episode
   page; Castbox channel; Ivy, Reason and Listen Notes pages;
   creators.spotify.com profile; anchor.fm play URL; rochester.illinois.gov/police;
   Housecreep entry; Unmask page; Lee Enterprises collection; Facebook post and
   page URLs (Springfield Leaks post, TheNotoriousPrez, RochesterILPolice,
   sangamoncountysheriff); sangamonsun.com Willimantic items; cashfortips.us
   Newsroom cold-case-homicide-investigation prefix.
4. Error cells listed per pattern in Section 5 (notably 59 cells of the
   non-www SJ-R pattern and 21 cells of the non-www Giglio pattern) remain
   unresolved and should be retried when the index server is healthy.
5. Payloads not downloaded: the other seven 2013 Police Beat posts, the 2017
   program pages, the Sangamon cold cases CC captures, and the later notice
   captures. Index rows for all of them are held; the payloads are retrievable
   from data.commoncrawl.org by the filename, offset and length in the saved
   index files.

## 7. TEXT ONLY, NOT CAPTURED register

Per Terry's capture standard (December 9, 2026), the following were obtained by
text fetch or search only. No capture is held for any of them, none supports any
finding in this report, and each is on the recapture worklist:

| Source | Exact URL | Why no capture is held |
|---|---|---|
| Web search results page for "archive.ph cashfortips.us Norma Lipskis" (browser.search) | Search session 5449816476913262245 (search-results://query?query=archive.ph cashfortips.us Norma Lipskis) | Search tool returns text only; result pages are not saved as captures in this environment. Used only to note that no indexed archive.today snapshot of a case URL surfaced; that observation is reported as a search result, not as evidence. |
| Web search results page for "\"archive.today\" OR \"archive.ph\" giglio-bradylist.com Andrew Henton" (browser.search) | Search session 1441343083247853221 (search-results://query?query="archive.today" OR "archive.ph" giglio-bradylist.com Andrew Henton) | Same as above. |
| Memento Time Travel API request for the cashfortips.us notice URL | https://timetravel.mementoweb.org/api/json/2016/https%3A%2F%2Fwww.cashfortips.us%2FArchives%2FCold-Cases%2Fseeking-information-about-2013-death-of-norma-lipskis | Server returned an empty reply (curl exit 52); no content was obtained at all. Curl log: `evidence/memento-curl.log`. |
| archive.ph URL history page for the Giglio profile (browser.open attempt) | https://archive.ph/https://giglio-bradylist.com/individual/andrew-james-henton | Page fetch failed with an upstream network error; no content returned, nothing held. Not repeated. |

Held as themselves (not in this register): all Common Crawl index JSON responses
(`evidence/cc-index/`), all WARC payloads (`evidence/cc-payloads/`), the
collinfo list (`evidence/cc-collinfo.json`), and the archive.today CAPTCHA
responses (`evidence/archive-today/at-test-*.html`), which are captures of the
block page and prove only the block.

## 8. Breadcrumb leads and live browser requirements

Breadcrumb leads:

1. **The January 2018 notice view count (1,441 views on the Newsroom form)**
   gives a measurable early audience for the notice that no prior lane had. The
   Archives form's later captures may carry their own counters; a payload pass
   over the saved index rows for the notice (Section 6, item 5) could chart the
   count by year.
2. **CC's 2017 crawls of cashfortips.us are deep** (full Archives sections in
   April and June 2017). A payload pass on the 2017 program pages
   (`cold-case-reward-program-extended` and the program launch item) would hold
   the program era paper from a second archive, matching what Lane V worked
   from the live site and Wayback.
3. **The RPD site in CC runs December 2013 to January 2018 in depth.** The
   prefix returns cover only the patterns run; a rochesterilpolice.com domain
   wildcard pass (Section 6, item 1) would likely surface more era pages (the
   2013 home page, part time officers page) in CC copies independent of Wayback.
4. The duplicate notice variants (-5, -6) appear in CC on the **same date**
   (June 30, 2022) as their first Wayback captures, which suggests a site side
   duplication event that day rather than two archives independently finding
   them later. Analysis only; the index rows are documented.

Live browser requirements (for the parent; this lane cannot operate a browser):

1. **archive.today, all targets.** A live browser session that can pass the
   archive.today CAPTCHA, then the URL history interface
   (`https://archive.ph/<target URL>`) for, at minimum: the cashfortips.us
   notice (both forms) and Cold Cases index; the giglio-bradylist.com Henton
   profile; the SJ-R August 4, 2014 article; the WCIA June 29, 2016 page and
   its digital-stage/amp forms; the Legacy obituary URLs for Norma (IDs
   18358312, 32233755) and Eugene (ID 32494777); the Spotify episode 55 page;
   rochesterilpolice.com July 2013 beat and duty roster; spearpoint.us. Any
   snapshot found should be saved as a full page capture with date and URL per
   the capture standard.
2. Nothing else in this lane requires a browser; all Common Crawl material was
   obtained through the public index API and the public data host.
