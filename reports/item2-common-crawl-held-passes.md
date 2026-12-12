# Round 13, Item 2: The Owed Common Crawl Passes, Worked From Held Data Only

Investigation: homicide of Norma J. Lipskis, Rochester, Illinois, July 25, 2013.
Lane run: December 9, 2026 (CST). Round 13, held data passes.
Scope honored: data already held only. The live Common Crawl index was not queried, no payload was downloaded, no live site was browsed, nothing was sent, no person was contacted, nothing was purchased.

Source material worked, all held in Round 12 Lane CG (`round-12-back-rooms/lane-cg-other-archives/`):

* The lane report `lane-cg-other-archives.md`, especially Section 5 (scoped negatives) and Section 6 (the owed worklist).
* `evidence/cc-index/*.json`: 1,652 saved index response files (plus `prefix-map.txt`). Parsed in full for this pass: 20,600 unique index rows after de-duplication on URL, timestamp, filename and offset. Held rows cover only three hosts: www.cashfortips.us (19,970 rows before de-duplication), cashfortips.us (200), rochesterilpolice.com (434) and sangamonil.gov (3 rows in the files, 2 unique captures; see Section 4).
* `evidence/cc-payloads/`: 9 WARC payloads, each held as a `.warc.gz` and a `.warc.txt` extract. The gz and txt forms were grepped independently for this pass and agree.
* `evidence/cc-targets.txt`, `evidence/cc-query-log*.txt`, `evidence/cc-harvest-summary.txt`.
* For the comparison in Section 3: Round 10 Lane BU's report and its held CDX file `round-10-exhaustion/lane-bu-wayback/evidence/cdx-rochesterilpolice.com.txt` (1,138 rows, 1,138 unique URLs as parsed for this pass).

Owed items addressed: Round 12 breadcrumb register leads 11, 12, 13 and 14, and Lane CG Section 6 item 5, each as far as held data reaches.

Labels used: documented (in a held index row or held WARC payload), reported (a prior lane states it), not found (searched in held data, with the search stated), analysis.

No suspect is named in this report. The tipster is DO NOT PUBLISH material and is neither named nor quoted here.

## 1. Item (a): Notice view counters (register lead 12)

### 1.1 What the held payloads actually contain

Documented. Every held payload in `evidence/cc-payloads/` was grepped for the EasyDNNNews counter element (`EDN_number-views` and the literal text "Number of views"), in both the `.warc.gz` and `.warc.txt` forms. Result across all 9 held payloads:

| Held payload | WARC date (UTC) | URL form | View counter present? |
|---|---|---|---|
| `newsroom-notice-20180120.warc.gz` | 2018-01-20T23:06:11Z | Newsroom | Yes: "Number of views: 1441" (line 294 of the txt extract), with "0 Comments" beside it |
| `archives-notice-20180124.warc.gz` | 2018-01-24T09:51:04Z | Archives | No. The meta block carries only the publish date line, "6 July 2016" |
| `archives-notice-5-20220630.warc.gz` | 2022-06-30T02:09:57Z | Archives, -5 duplicate | No. Publish date line only |
| `archives-notice-6-20220630.warc.gz` | 2022-06-30T01:45:52Z | Archives, -6 duplicate | No. Publish date line only |
| `cold-cases-index-20170426.warc.gz` | April 26, 2017 crawl | Cold Cases index (list template) | No counter element anywhere in the payload (0 matches) |
| The 4 held RPD payloads (July 2013 beat x2, duty roster, who we are) | 2013 to 2014 | rochesterilpolice.com | No counter element (not a cashfortips.us page; checked for completeness) |

Documented, and it explains the shape of the result: the counter is a feature of the Newsroom article template, not of the Archives article template. The Newsroom payload's meta block lists publish date, author and view count. The Archives payloads use a different details template whose meta block lists the publish date only. So the absence of a counter in the three held Archives payloads is a template fact, not missing data inside those payloads.

### 1.2 The counter by date chart that held payloads support

Documented. The chart has exactly one point. Any longer chart would be invented, and none is offered.

| Capture date | URL form | View count | Source held |
|---|---|---|---|
| January 20, 2018 | Newsroom (`www.cashfortips.us/Newsroom/seeking-information-about-2013-death-of-norma-lipskis`) | 1,441 | `cc-payloads/newsroom-notice-20180120.warc.gz` |

Analysis: the notice's own date line is July 6, 2016, so 1,441 is the cumulative Newsroom form count as of January 20, 2018, about 18 months after the notice date. No rate, trend or later total can be derived from held payloads, because the only other held notice payloads carry no counter at all, and the later Newsroom captures (July 16, September 25 and December 15, 2018) exist only as index rows.

### 1.3 Notice index rows whose payloads are NOT held (these stay owed)

Documented. The held index files carry 67 unique rows naming the notice slug: 55 page rows (Archives form, Newsroom form, and the -5 and -6 duplicates, http and https forms) and 12 Login redirect rows that name the notice in their returnurl parameter. Four of the 55 page rows are the held payloads above. The other 51 page rows, by capture, are:

* Archives form: April 22, 2018 (CC-MAIN-2018-17); July 17, 2018 (2018-30); September 25, 2018 (2018-39); December 15, 2018 (2018-51, http and https rows at the same timestamp); January 21, 2019 (2019-04); March 25, 2019 (2019-13); May 22, 2019 (2019-22); August 21, 2019 (2019-35); December 11, 2019 (2019-51); July 8, 2020 (2020-29); April 17, 2021 (2021-17); October 19, 2021 (2021-43); June 30, 2022, the base form (2022-27); November 29, 2022 (2022-49); February 2, 2023 (2023-06); April 1, 2023 (2023-14); May 28, 2023 (2023-23); September 30, 2023 (2023-40); April 19, 2024 (2024-18); May 30, 2024 (2024-22); July 17, 2024 (2024-30); October 5, 2024, http form (2024-42); November 3, 2024 (2024-46); January 16, 2025, two rows (2025-05); April 24, 2025 (2025-18); May 22, 2025 (2025-21); August 5, 2025, http form (2025-33); September 10, 2025 (2025-38); November 12, 2025 (2025-47); December 13, 2025 (2025-51); March 11, 2026, http form (2026-12); May 20, 2026 (2026-21); July 16, 2026 (2026-30); August 13, 2026 (2026-34); November 10, 2026 (2026-47).
* Newsroom form: July 16, 2018 (2018-30); September 25, 2018 (2018-39); December 15, 2018 (2018-51, http row; the https row at the same timestamp is a second row for the same capture event).
* -5 duplicate: October 5, 2024 (2024-42); April 29, 2025 (2025-18); August 5, 2025 (2025-33); February 12, 2026 (2026-08); March 11, 2026 (2026-12); October 10, 2026 (2026-43).
* -6 duplicate: October 5, 2024 (2024-42); April 29, 2025 (2025-18); October 15, 2025 (2025-43); March 11, 2026 (2026-12).

Two corrections to Lane CG Section 3.1 fall out of the full held row list, stated as documented from the held files: the Archives form also has an April 22, 2018 capture and a September 25, 2018 capture, and the Newsroom form also has a September 25, 2018 capture, none of which the lane report's by form list mentions; and the base Archives form has captures in November 2022 and through 2023 to 2026 beyond the dates the lane list gives. The lane's headline dates (first captures January 20 and 24, 2018; duplicates first June 30, 2022) are confirmed by the rows.

Payloads that would extend the counter chart, in order of value: the three later Newsroom rows (July 16, September 25, December 15, 2018), because the Newsroom template is the one that prints a counter. The Archives rows cannot extend the chart on the evidence of the held Archives payloads, whose template prints no counter.

## 2. Item (b): The 2017 program pages (register lead 13)

Documented. No payload for any program page is held. `evidence/cc-payloads/` contains no file for the extended program page, the program launch item, or any other cashfortips.us News or Cold Cases article; the only cashfortips.us payloads held are the four notice payloads and the April 26, 2017 Cold Cases index. So no program page text can be extracted or summarized from held data, and none is. What held data supports is a row inventory.

### 2.1 `cold-case-reward-program-extended` (Archives/News form)

Documented. 41 page rows in the held index files (plus 11 Login redirect rows naming it), April 26, 2017 to September 6, 2026. The three 2017 rows, in full:

| Collection | Timestamp (UTC, as indexed) | Filename | Offset | Length |
|---|---|---|---|---|
| CC-MAIN-2017-17 | 20170426231600 | crawl-data/CC-MAIN-2017-17/segments/1492917121752.57/warc/CC-MAIN-20170423031201-00463-ip-10-145-167-34.ec2.internal.warc.gz | 472240819 | 16075 |
| CC-MAIN-2017-26 | 20170626065657 | crawl-data/CC-MAIN-2017-26/segments/1498128320685.63/warc/CC-MAIN-20170626064746-20170626084746-00293.warc.gz | 501297213 | 16081 |
| CC-MAIN-2017-34 | 20170824044822 | crawl-data/CC-MAIN-2017-34/segments/1502886133032.51/warc/CC-MAIN-20170824043524-20170824063524-00293.warc.gz | 486642878 | 16069 |

Later page rows by year (rows only, payloads not held): 2018: 6; 2019: 9; 2020: 5; 2021: 9 (including the -1 to -6 suffixed duplicate variants, all captured January 18, 2021); 2022: 3; 2025: 3; 2026: 3. Lane CG reported the April and June 2017 captures; the held rows add a third 2017 capture, August 24, 2017.

### 2.2 The program launch item, `program-initiated-to-help-resolve-unsolved-homicide-cases` (Archives/Cold-Cases form)

Documented. 20 page rows in the held index files (plus 8 Login redirect rows), but none in 2017. Earliest held row: January 19, 2018, timestamp 20180119013315, CC-MAIN-2018-05, filename crawl-data/CC-MAIN-2018-05/segments/1516084887692.13/warc/CC-MAIN-20180119010338-20180119030338-00425.warc.gz, offset 424671740, length 19135. Page rows by year: 2018: 8; 2019: 2; 2024: 2; 2025: 4; 2026: 4 (including -9 and -10 duplicate variants, May 20, 2026). Analysis: if Lane CG's phrase "the program launch item" meant this slug, then its statement that the program pages were captured in the April and June 2017 crawls holds only for the extended page; the launch item's held rows begin in January 2018. No 2017 row for this slug exists anywhere in the 1,652 held index files.

### 2.3 Adjacent program era rows found in the same held files

Documented. Two further program era articles carry 2017 rows in the held index files, neither with a held payload:

* `crime-stoppers-board-increases-maximum-reward` (Archives/News): April 26, 2017 (CC-MAIN-2017-17, offset 481382327, length 16313, same WARC file family as the extended page row above, segment file ending 00491); June 26, 2017 (CC-MAIN-2017-26, offset 462789317, length 16331); August 24, 2017 (CC-MAIN-2017-34, offset 506156267, length 16324). A plural slug form, `crime-stoppers-board-increases-maximum-rewards`, has one further 2017 row: December 18, 2017 (CC-MAIN-2017-51, offset 315971827, length 16983).
* `crime-stoppers-coordinator-works-to-publicize-reward-program` (Archives/News and Newsroom forms): 45 page rows held, but the earliest is January 19, 2018; no 2017 row.

Verdict for item (b): rows only. The payload pass on the 2017 program pages is still owed; the three 2017 rows in Section 2.1 (and the adjacent rows in Section 2.3) carry the exact filename, offset and length a later pass needs to pull them from data.commoncrawl.org.

## 3. Item (c): rochesterilpolice.com over held data (register lead 14), and the never run wildcard domains (register lead 11)

### 3.1 Method and limit

Documented. Held index rows for rochesterilpolice.com number 434 unique rows. They exist because Lane CG ran 13 prefix patterns on a 41 collection spread, not a domain wildcard; Lane CG Section 6 item 1 records that the wildcard was never run. Mining the held files is therefore the wildcard equivalent over held data only: it can list every URL the held rows contain, and it cannot surface any URL the prefix patterns never asked about. The live wildcard pass itself stays owed.

### 3.2 Every URL in the held rows, with earliest capture

Documented. 12 distinct URLs:

| URL (as indexed) | Rows | Earliest capture (UTC) | Latest capture |
|---|---|---|---|
| http://rochesterilpolice.com/july-2013-police-beat | 50 | December 6, 2013 (20131206180903) | January 22, 2018 |
| http://rochesterilpolice.com/duty-roster | 54 | December 7, 2013 (20131207203519) | October 26, 2016 |
| http://rochesterilpolice.com/august-2013-police-beat | 44 | December 8, 2013 (20131208105132) | January 27, 2020 |
| http://rochesterilpolice.com/june-2013-police-beat | 47 | December 10, 2013 (20131210201455) | August 24, 2016 |
| http://rochesterilpolice.com/who-we-are | 55 | December 12, 2013 (20131212083634) | January 19, 2017 |
| http://rochesterilpolice.com/january-2013-police-beat | 25 | December 12, 2013 (20131212193742) | January 22, 2018 |
| http://rochesterilpolice.com/september-2013-police-beat | 51 | December 13, 2013 (20131213014159) | January 27, 2020 |
| http://rochesterilpolice.com/february-and-march-2013-police-beat | 21 | December 13, 2013 (20131213053226) | January 27, 2020 |
| http://rochesterilpolice.com/december-2013-police-beat | 28 | March 9, 2014 (20140309155451) | January 19, 2017 |
| http://rochesterilpolice.com/october-and-november-2013-police-beat | 57 | March 7, 2014 (20140307111716) | January 22, 2018 |
| https://rochesterilpolice.com/who-we-are/ (trailing slash form) | 1 | January 17, 2021 (20210117181220) | same |
| https://rochesterilpolice.com/duty-roster/ (trailing slash form) | 1 | January 20, 2021 (20210120232950) | same |

Row counts and date ranges agree with Lane CG Section 3.2 for the four pages it counted (July beat 50, roster 54, Who We Are 55). Two small additions from the full held row list: the December 2013 beat's earliest held CC row is March 9, 2014, and the October and November beat's is March 7, 2014, so for those two posts the held CC rows do not begin in the December 2013 crawl, as the lane report's summary sentence suggests; they begin in March 2014.

### 3.3 Flag check against Wayback work

Documented. Each of the 12 URLs above was compared, normalized for scheme, www prefix and trailing slash, against the 1,138 unique URLs in Lane BU's held CDX file for rochesterilpolice.com and against the pages Lane CG and Lane BU name as known (the eight 2013 Police Beat posts, the duty roster, Who We Are, the home page, the part time officers page, and the dated welcomes post form). Result: not found, as a novelty. All 12 URLs are already known from the Wayback work; the two 2021 https trailing slash rows are the same roster and Who We Are pages in a later URL form, also present in BU's CDX. No URL in the held CC rows is new to the investigation.

Analysis: the converse gap is the real one. BU's CDX holds 1,138 unique URLs for this domain; the held CC rows touch 12 of them (10 distinct pages). Everything else on the site, including the home page and the part time officers page that Lane CG's lead 3 hoped a wildcard would surface in CC copies, is absent from held CC data because the prefix patterns never asked for it. That is a coverage statement about the held files, not a Common Crawl negative.

### 3.4 The never run wildcard domains: held rows check

Documented, per domain. All 1,652 held index files were parsed and also grepped raw for each domain string. Held index files exist only for the cashfortips.us domain wildcard, the spearpoint.us domain wildcard, and the prefix patterns listed in Lane CG Section 1. Result:

| Domain | Index rows in held files | Index files held for it | Status |
|---|---|---|---|
| rochesteril.org | 0, not found in held data | none | Owed and untouched |
| sangamoncounty-sheriff.com | 0, not found in held data | none | Owed and untouched |
| sheriff.co.sangamon.il.us | 0, not found in held data | none | Owed and untouched |
| spearpointtactics.com | 0, not found in held data | none | Owed and untouched |
| therochesterstation.com | 0, not found in held data | none | Owed and untouched |

No row for any of these five domains happens to sit inside any held file, including inside the cashfortips.us domain returns. Their absence here proves nothing about Common Crawl itself; the queries were never run (Lane CG Section 6 item 1, register lead 11).

## 4. Item (d): The Sangamon County cold cases CC captures

Documented. Rows only; no payload is held for either capture (Lane CG Section 3.3, confirmed: no sangamonil.gov file exists in `cc-payloads/`). The held index files contain 2 unique captures of the county cold cases page:

| Collection | Timestamp (UTC) | URL (as indexed) | Filename | Offset | Length | Status |
|---|---|---|---|---|---|---|
| CC-MAIN-2024-10 | 20240222132920 | https://sangamonil.gov/departments/s-z/sheriff/cold-cases | crawl-data/CC-MAIN-2024-10/segments/1707947473819.62/warc/CC-MAIN-20240222125841-20240222155841-00105.warc.gz | 528360794 | 26167 | 200 |
| CC-MAIN-2026-47 | 20261115065940 | https://sangamonil.gov/departments/s-z/sheriff/cold-cases | crawl-data/CC-MAIN-2026-47/segments/1793958568063.2/warc/CC-MAIN-20261115052653-20261115082653-00705.warc.gz | 449671656 | 27803 | 200 |

One precision against Lane CG Section 3.3, documented from the held files: the lane report says the page is held at those two dates "plus the www form of the same two captures." In the held files, each capture appears twice, once in the non-www pattern's response file and once in the www pattern's response file, but both copies carry the same non-www URL, the same filename, offset, length and digest. No row with a www.sangamonil.gov URL is present in the held files. So the held inventory is 2 captures, 4 file appearances, 0 www form rows. Nothing about the page text in CC can be claimed from held data, and nothing is.

## 5. Closing table: each owed item, worked or still owed

| Owed item | Disposition |
|---|---|
| (a) Notice view counters, register lead 12 / Lane CG Section 8 lead 1 | WORKED FROM HELD DATA. Every counter present in held payloads extracted: exactly one, 1,441 views on the Newsroom form as of January 20, 2018. The chart held payloads support has that single point, and the reason is documented: the Archives template prints no counter, so the three held Archives payloads (January 24, 2018; June 30, 2022 x2) carry none. STILL OWED in part: payloads for the 51 notice index rows listed in Section 1.3, above all the three later Newsroom rows (July 16, September 25, December 15, 2018), the only rows whose template would print a later counter. |
| (b) 2017 program pages, register lead 13 / Lane CG Section 6 item 5 | WORKED FROM HELD DATA as a row inventory; STILL OWED as a payload pass. No program payload is held, so no text could be extracted or summarized. Held rows inventoried: `cold-case-reward-program-extended`, three 2017 rows in full (April 26, June 26, August 24, 2017, with collection, filename, offset and length), 41 page rows in total; the launch item `program-initiated-to-help-resolve-unsolved-homicide-cases`, 20 page rows, none in 2017, earliest January 19, 2018; adjacent 2017 rows for the board maximum reward item also inventoried. Missing exactly: the WARC payloads at the offsets given in Sections 2.1 and 2.3. |
| (c) rochesterilpolice.com wildcard equivalent, register lead 14 | WORKED FROM HELD DATA. All 434 held rows mined: 12 distinct URLs, earliest capture per URL in Section 3.2, and a flag check against Lane BU's held CDX (1,138 unique URLs) and the known page list. No URL is new; all 12 are already known from Wayback work. STILL OWED: the actual domain wildcard query against the live CC index (never run; the held rows come from 13 prefix patterns and touch only 10 distinct pages of a site Wayback holds at 1,138 URLs), plus payloads for the seven 2013 Police Beat posts other than July, which Lane CG Section 6 item 5 also lists as not downloaded. |
| (c, second half) Never run wildcard domains, register lead 11 | STILL OWED, untouched, per domain: rochesteril.org, sangamoncounty-sheriff.com, sheriff.co.sangamon.il.us, spearpointtactics.com, therochesterstation.com. Held data checked for all five: zero rows and zero index files for each; nothing happened to be held. Missing exactly: the `matchType=domain` index query for each domain across the collections, which only a live pass can run. |
| (d) Sangamon County cold cases CC captures, Lane CG Sections 3.3 and 6 item 5 | WORKED FROM HELD DATA as a row inventory. Two unique captures held as rows (February 22, 2024, CC-MAIN-2024-10; November 15, 2026, CC-MAIN-2026-47), with filename, offset and length in Section 4; the lane report's "www form" rows are, in the held files, duplicate appearances of the same non-www rows. STILL OWED: both payloads, at the offsets given; no CC page text is held. |
| Lane CG Section 6 item 5, remainder (later notice captures) | Covered under (a): rows inventoried in Section 1.3; payloads still owed. |

End of report.
