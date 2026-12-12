# Round 13, Item 1: Sheriff's Office Cold Cases Page Diff (Held Data Only)

Investigation: Henton Lipskis. Round 13, held data rework.
Run: December 9, 2026 (CST). No live site was browsed or fetched for this item. No Wayback download, no Common Crawl download, nothing sent, no contact, no purchase.
Page studied: Sangamon County Sheriff's Office, Cold Cases, `https://sangamonil.gov/departments/s-z/sheriff/cold-cases`
Labels used throughout: **documented** (in a held file, checked directly in this run), **reported** (a held lane record states it), **not found** (searched in the held material named, with the search stated), **analysis** (inference, labeled as such).
This report is about the contents of one webpage only. It names no suspect in any case. The tipster is not named or quoted anywhere in this report.

## Central answer

**Not found: Norma Lipskis does not appear in any held text version of this page.**

Documented, scoped exactly:

1. Every held payload of this page (two HTML files, one PDF print of one of them, and one live capture PDF, all dated December 9, 2026 in the held records) was searched directly in this run. The word Lipskis occurs 0 times in each. The word Norma as a standalone word occurs 0 times in each. The page lists eight cases, named in Section 3, and she is not one of them.
2. That answer covers the held text only. For the 26 Wayback captures (April 7, 2023 to August 11, 2026) and the 2 distinct Common Crawl captures found in held index data, **no page payload is held at all**. Those captures are index rows only: a timestamp, a status code, and a content digest. A digest cannot be searched for a name. So this report does not claim she was absent from the page on those capture dates; it claims only that no held text shows her on it, and that no held index row is a case detail page or an image for her (Sections 5 and 6).
3. Analysis: the strongest honest statement the held data supports is this. The page as captured in full on December 9, 2026 does not list her, the page's own image folder as indexed in the held Lane CL dump holds images for exactly the eight listed cases and no other person, and no held archive index holds a Lipskis URL, subpage, or case detail page under this site. Whether she appeared in the text of any of the 28 index only captures cannot be answered from held data.

## 1. Held payloads: inventory, hashes, and the one real diff that was run

Documented. Four held payload files, three distinct file contents, one distinct page text.

| # | Held file | SHA-256 | Size | What it is, per held records |
|---|---|---|---|---|
| P1 | `round-3-back-roads/lane-v-other-years-other-towns/evidence/01-sangamon-sheriff-cold-cases.html` | `ade6a099351320a8669f1cb93a0b6410c0ecf9f203c1015a356be50c1cf40ef9` | 206,386 bytes | Raw HTML of the page, captured December 9, 2026 (reported in the Lane V evidence table) |
| P2 | `round-4-leads/lane-ac-money-systems/evidence/07-sheriff-cold-cases-page.html` | `fc2289960e6a71c42afca43ea13b40259712ab7182411388b39f7087694059af` | 206,386 bytes | Raw HTML of the same page, captured December 9, 2026 (reported in the Lane AC evidence index and in the 07b text capture beside it) |
| P3 | `round-3-back-roads/lane-v-other-years-other-towns/evidence/01-sangamon-sheriff-cold-cases-pdf-print.pdf` | `f04e88b1f69f56aa6c2b87dfec6d34d029d0d446a7f03daaece253e7ab79780c` | 46,351 bytes, 21 pages, WeasyPrint 70.0 | PDF print generated December 9, 2026 from P1, per the print's own first page. A rendering of P1, not an independent capture |
| P4 | `capture-pass-2026-12-09/scso-cold-cases-page-live.pdf` | `d142ca69569b5b2eb0d558c37636edc1dbe6526c0f0701e156f0d6244e8a0f1c` | 11,275,965 bytes, 7 pages, Chrome Skia print, PDF creation date December 10, 2026 04:01 UTC | Live browser capture of the same page, December 9, 2026 (CST) |

### 1A. P1 against P2: byte diff run in this round

Documented. The two HTML files are the same length and differ in exactly 292 bytes, in exactly three places, all of them per request server tokens and none of them page content:

1. The `__VIEWSTATE_CACHEKEY` hidden field value (differs, as it does on every request to this kind of site).
2. The `__EVENTVALIDATION` hidden field value (a long encoded token, differs).
3. The `__RequestVerificationToken` hidden field value near the end of the file (differs).

After stripping markup, scripts, and styles from both files, the extracted visible text is **byte identical**: 1,007 text lines, no text difference at all. Both files reference the same eight case images in the same order. Both contain the same case numbers. A whole tree search for other held files carrying this page's heading text ("They are not forgotten") returned only P1, P2, the 07b text capture, and lane reports quoting them. Not found: no third held HTML version of this page exists anywhere in the investigation tree.

### 1B. P3 and P4 against P1 and P2

Documented. Text was extracted from both PDFs with `pdftotext` in this run and compared against the extracted HTML text:

1. P3 (print of P1) carries the same eight cases, the same case numbers, and the same case wording as P1. Its only additions are its own cover lines identifying it as a print of P1 dated December 9, 2026.
2. P4 (live capture) carries the same eight cases, the same case numbers, and, sentence by sentence, the same case wording as P1 and P2. A word level comparison of the case section (heading to copyright line) matched except for rendering artifacts of the print process itself: the print spells out link targets that the HTML keeps in markup (the Crime Stoppers telephone link and the Submit Tip mailto link, whose target in the HTML is `SangamonColdCaseTips@SangamonIL.Gov` with a subject line naming each case), and line break hyphenation. No case was added, removed, reordered, or reworded between the HTML captures and the live PDF capture.
3. Lipskis search, run on the extracted text of both PDFs: 0 occurrences in P3, 0 in P4. Norma as a standalone word: 0 in both. (Method note: a plain substring search for "norma" in raw HTML is not usable, because the site's own CSS class name "Normal" contains those letters. All counts in this report use word boundary matching on extracted text, and the raw HTML was also searched for "lipskis", which occurs 0 times and has no such false positive problem.)

Conclusion of Section 1, documented: the investigation holds exactly **one distinct text version** of this page, captured three ways on December 9, 2026. There is no second held text version to diff it against. Every earlier version exists in held data as an index row only.

## 2. The one held version, in its own words

Documented, from P1 and P2 (identical text), confirmed against P4.

Page heading: "Cold Cases. They are not forgotten."
Tip instruction on the page: "To submit an anonymous tip for a case, please click the "Submit Tip" button under the case description. Name and Phone Number are optional. Tips can also be submitted by contacting Crime Stoppers at (217) 788-8427."

## 3. Case list extracted from the held version

Documented. Eight cases, in page order. Names and case numbers only, copied from the held text.

| # | Case as listed on the page | Type as listed | Case number(s) as listed | Date element as listed |
|---|---|---|---|---|
| 1 | Mike Schmidt | MISSING PERSON | SG18-20717 | Last seen June 10, 2018, Pawnee |
| 2 | Michael E. Dunn | HOMICIDE | SG16-21699 | July 9, 2016, Springfield |
| 3 | Michelle Bianco | MISSING PERSON | SG08-8065 | Last seen April 5, 2008, Springfield. Page update text states her remains were located April 15, 2024 |
| 4 | Marianne "Misty" Pippenger | HOMICIDE | SG98-8799 | March 29, 1998, Springfield |
| 5 | Patricia Abu-Tayeh (Danner) | MISSING PERSON | C89-601 (original), SG96-23737 | Last seen January 7, 1989, Glenarm |
| 6 | Brenda S. Bottoms | MISSING PERSON | C87003619 (original), SG22-12342 | Last seen June 28, 1987, Auburn |
| 7 | H. W. "Dick" Buecker | MISSING PERSON | SG81-39068 | Last seen November 18, 1981, Loami. Entry notes a $5,000 reward for information leading to an arrest |
| 8 | Louis Silotto | HOMICIDE | SG71-15 | January 6, 1971, Springfield |

Not found in this list, and not found anywhere else in the held page text: Norma Lipskis. No ninth case, no Rochester case, and no 2013 case of any kind appears in the held version. The earliest case year listed is 1971 and the latest is 2018; the list is not in chronological order.

The 07b text capture held beside P2 (`07b-sheriff-cold-cases-page-TEXT-CAPTURE.txt`) records the same eight cases in the same order and states that the name Lipskis occurs 0 times in P2. Documented: this round's independent recount agrees with it exactly.

## 4. The Wayback CDX index: 26 captures, capture by capture

Documented. Sources, which agree with each other exactly, row for row:

1. `round-10-exhaustion/lane-bu-wayback/evidence/cdx-sangamonil-cold-cases.txt` (plain text CDX).
2. `capture-pass-2026-12-09/bulk-c/wayback-cdx-json/cited-sangamonil-cold-cases.json`.
3. `capture-pass-2026-12-09/bulk-c/wayback-cdx-json/cited-www-sangamonil-cold-cases.json` (byte equivalent content to file 2; the www and non www queries returned the same combined row set).

All 26 rows are for the one URL, in its two host forms (`sangamonil.gov` and `www.sangamonil.gov`). Timestamps below are the CDX timestamps, which are UTC. Status and digest are copied from the held index. **Text held: NO for every row.** No payload for any of these 26 captures is held anywhere in the investigation tree (whole tree search in Section 1A).

| # | Capture (UTC) | Host form | Status | Digest | Text held |
|---|---|---|---|---|---|
| 1 | 2023-04-07 10:15:40 | non www | 200 | YGHOSI2VQHUZ2REGKOXNKYLSZSPGLCA4 | No, index only |
| 2 | 2023-06-05 06:57:34 | www | 200 | MAXA4EIALL3YWDQLC5KGTHMOEK7OFPHK | No, index only |
| 3 | 2023-06-09 02:16:31 | non www | 200 | UW3YEYAEZHZES34VYRZ75MOYC6Z2AEGC | No, index only |
| 4 | 2023-12-06 04:44:42 | www | 200 | YD4ZFZMNH7NB6BUFDJT3AZPWU2DHA2OR | No, index only |
| 5 | 2023-12-08 00:32:51 | non www | 200 | JJLZE63KT7ISUA2XVUSM3GCBZXSA6RAO | No, index only |
| 6 | 2023-12-14 20:48:25 | non www | 200 | YMSOCG6RRN7O6PJRT4QTH4OW6DJITXZ2 | No, index only |
| 7 | 2024-02-22 13:29:20 | non www | 200 | B6L2IE7LHZCQAZ4R6H64U3S3RVBRGVQT | No, index only |
| 8 | 2024-05-20 16:24:58 | non www | 200 | AT7NTSZPH2ZOBIMDOGHBLN4USFJJWD3P | No, index only |
| 9 | 2024-05-23 18:51:20 | non www | 200 | MWTZ7BONHGAWB6PGXDMPMLABOI4BINCQ | No, index only |
| 10 | 2024-07-26 21:11:51 | non www | 200 | 27WSPJVJQBM5XWLM44OCM5KVWCHEHVJG | No, index only |
| 11 | 2024-08-12 14:50:32 | non www | 200 | J54IGEBED7KGXCOIQQ7A77YOM7BOLLML | No, index only |
| 12 | 2024-09-11 00:56:17 | non www | 200 | OIGKSRTFZJMQ3CLLX5JWO2N2XTH3P2UN | No, index only |
| 13 | 2024-12-06 02:41:04 | non www | 200 | 7FXVBOVW5CFZEET4KUWBVNYYLGJ6QPY7 | No, index only |
| 14 | 2025-02-24 16:10:32 | non www | 200 | V3UER67VMTIWAWOYN77UDFRK5YK4GVWS | No, index only |
| 15 | 2025-03-16 13:01:15 | non www | 200 | E3QFMM7PEPDMVZ2AEKNV44J5BUAABBJ2 | No, index only |
| 16 | 2025-03-23 15:05:28 | non www | 200 | XGZYCQDBBHDNGFSDTDGO62BBXNAGCHXK | No, index only |
| 17 | 2025-05-25 02:37:40 | non www | 200 | 36OJWV7MOPOFX4GVNTAF3W5FT6DXH6CA | No, index only |
| 18 | 2025-09-12 10:46:28 | non www | 200 | ETOXIBORN7BSIAWDRCUJHOZK4BFRENJO | No, index only |
| 19 | 2025-11-27 04:11:47 | non www | 200 | SSAQISN2ORRPPVEJM2CAI235JWKVDH4W | No, index only |
| 20 | 2025-12-08 11:11:04 | non www | 200 | CCZQ7OD2CUWNSMTY2UO3S4QMLOVS6EVV | No, index only |
| 21 | 2026-02-07 07:34:27 | www | 302 | 6JM4QNIGQF6DDTOUUWBH6ETSDF7FU2QE | No, index only |
| 22 | 2026-02-14 23:34:56 | non www | 200 | H3HOXBTCEK35HEJCZNIXJV672W55L5X6 | No, index only |
| 23 | 2026-04-22 09:30:56 | non www | 200 | D3VZJN5S6ZFFZ5N6DKOQG7B2YNLAS4IZ | No, index only |
| 24 | 2026-04-26 03:10:25 | non www | 200 | XP4ZA7SUSTVYAP7GOJNU3AAPC7AHGQ3K | No, index only |
| 25 | 2026-07-22 20:42:05 | non www | 200 | EZMJXD7FXJLYGBR4452DS6AWMDGYZPS5 | No, index only |
| 26 | 2026-08-11 22:16:05 | non www | 200 | U766XODBUEOVAS2QGYZW4WGPNFPX7V7R | No, index only |

### 4A. What the digests do and do not prove

Documented: all 26 digests are distinct. No two captures in the index have the same digest. 25 rows are status 200 and one row, capture 21 on February 7, 2026 (www form), is status 302, a redirect response rather than a page.

Documented limit, stated plainly: a distinct digest proves only that the captured bytes differed from every other capture's bytes. It does not prove that any visible word changed, and this report claims no word level change for any of these 26 captures, because no text for any of them is held and no text diff on them was run.

Analysis, grounded in the one diff that was run: Section 1A shows that two fetches of this same page on the same day, with identical visible text, produce different bytes, because the site embeds fresh per request tokens (viewstate cache key, event validation, request verification token) in every response. A crawler capture of this page would therefore be expected to carry a new digest on almost every visit even if the page's words never changed. The 26 distinct digests are consistent with a page that changed, with a page that never changed, and with anything in between. They cannot separate those cases. Anyone who reads "26 different digests" as "the page was edited 26 times" is reading more than the index holds.

One change that can be bracketed, and no tighter: documented, the held December 9, 2026 text contains the Bianco update sentence recording an event of April 15, 2024. That wording cannot have been on the page before April 15, 2024. So at least one real content edit happened at some point between the page's creation and December 9, 2026, and the April 2024 date inside the text is the earliest moment it could have appeared. Which of the captures at or after capture 8 (May 20, 2024) first carried it is not found in held data, because none of their texts is held. No other real content edit can be dated, or even confirmed, from held data.

Also documented: the held index contains no capture of this URL before April 7, 2023 and none after August 11, 2026. The held December 9, 2026 capture is later than the last Wayback row, so it does not correspond to any of the 26.

## 5. Lane CL full domain CDX dump: variants beyond the 26

Source: `round-12-back-rooms/lane-cl-metadata-document-back-rooms/evidence/cdx-sangamonil.gov.txt`, 15,157 rows.

Documented method fact, from the held Lane CL summary (`cdx-summary.txt` in the same evidence folder): the dump's row count equals its unique URL count for every domain in it (for this domain, rows 15,157, unique URLs 15,157). It is a collapsed dump: one row per distinct URL, not one row per capture. That shape controls what it can and cannot add.

Findings, from a case insensitive search of the full dump for "cold" (19 rows) and a full search for "lipskis" (0 rows), both run in this round:

1. Canonical page: exactly **one** row, timestamp 20230407101540, status 200, digest YGHOSI2VQHUZ2REGKOXNKYLSZSPGLCA4. That is capture 1 of the 26, identical timestamp and digest. Documented: Lane CL adds **no** additional captures of the canonical URL. Because the dump is collapsed, it could not show the other 25 even though they exist in the Section 4 index; its silence about them is a property of the dump, not evidence about the page.
2. Singular variant, new: `https://sangamonil.gov/departments/s-z/sheriff/cold-case` (singular), one row, 20251224091404 (December 24, 2025), status 302, digest EYLSHF5OD42NSTAX763SAHNLUSMH5TFP. Documented as an index row only; no payload held; a 302 is a redirect, and held data does not show its target.
3. Two incidental URL forms that embed the page path, both index only, neither is a version of the page: a login URL carrying the page as its return address (20250421053221, status 200) and an `mhtax` URL carrying the path in query parameters (20231201102139, status 200).
4. Case images: 15 rows under `/portals/0/Departments/Sheriff/Images/Cold Cases/` (each image appears twice, once plain and once with a version query string, with identical digests within each pair, except the Buecker image, which appears once). The eight distinct images are, in the dump's naming: Schmidt_Mike.png (captured December 14, 2023), Michael_Dunn.jpg (October 28, 2025 and July 27, 2024 forms), Bianco_Michelle.png (December 14, 2023), Marianne_Pippenger.png (December 14, 2023), Patricia_Abu.jpg (December 14, 2023), Brenda_Bottoms.png (November 7, 2025 and July 27, 2024 forms), Harold_Buecker.jpg (July 27, 2024), Louis_Silotto.png (October 29, 2025 and July 27, 2024 forms). Documented: that is exactly the eight cases in the held page text, one image each, and the image names match the image references inside P1 and P2.
5. Not found in the Lane CL dump: any Lipskis image in that folder, any image for any ninth person, any cold cases subpage or case detail page under the Sheriff's section, and any URL anywhere in the 15,157 rows containing the name Lipskis (0 rows in the full dump, all sections, not just the Sheriff's).

Analysis: the image rows are the closest thing held data offers to a second witness about the page's case list across time. The images were crawled on dates spread from December 14, 2023 to November 7, 2025, and across that whole spread the set never grows past the same eight people. That is consistent with the eight case list being stable, but it is not proof: an image can be crawled because it is linked elsewhere, a page could list a case without an image, and the collapsed dump shows only one capture per image URL. It is supporting evidence, labeled analysis, and nothing more.

## 6. Lane CG Common Crawl index files: held rows for this URL

Sources: the held index files in `round-12-back-rooms/lane-cg-other-archives/evidence/cc-index/`, the held pattern map `prefix-map.txt`, and the held Lane CG harvest summary. Per the task, only held index data is reported here; no Common Crawl payload was downloaded for this item, and none is held for this URL (the held `cc-payloads/` folder contains Crime Stoppers and Rochester Police payloads only, no Sangamon County Sheriff payload).

Documented. Two patterns were run against this URL across a 41 collection spread, per the held Lane CG report: the non www prefix and the www prefix. Held results, from the harvest summary:

1. Non www pattern: 33 collections answered with no captures, 7 collections errored, **1 collection had a hit**.
2. Www pattern: 29 collections answered with no captures, 10 collections errored, **2 collections had hits**.
3. Errored collections are not negatives, per Lane CG's own method note, which this report adopts: a 502 or 504 from the index server is no answer at all.

The hit rows themselves, read directly from the held index JSON files in this round (three files, two distinct captures, because the November 2026 capture was returned under both patterns):

| Common Crawl collection | Index file held | Timestamp (UTC) | URL as indexed | Status | Digest | Length |
|---|---|---|---|---|---|---|
| CC-MAIN-2024-10 | `prefix-280ae799c7-CC-MAIN-2024-10.json` (filed under the www pattern) | 20240222132920, February 22, 2024 | https://sangamonil.gov/departments/s-z/sheriff/cold-cases | 200 | B6L2IE7LHZCQAZ4R6H64U3S3RVBRGVQT | 26,167 |
| CC-MAIN-2026-47 | `prefix-280ae799c7-CC-MAIN-2026-47.json` (www pattern) and `prefix-f44d7451ef-CC-MAIN-2026-47.json` (non www pattern), identical row in both | 20261115065940, November 15, 2026 | https://sangamonil.gov/departments/s-z/sheriff/cold-cases | 200 | HUXL34F6LU2GV2JHCQKBRYVVPT4B7PBB | 27,803 |

Documented observations on those two rows:

1. The February 22, 2024 Common Crawl row has the **same timestamp to the second and the same digest** as Wayback capture 7 in Section 4. Two independent archives indexed the same crawl moment with the same content digest. Its text is still not held in either archive's held material, so it adds corroboration of the capture, not readable text.
2. The November 15, 2026 Common Crawl capture is **not in the 26**: it is later than the last held Wayback capture (August 11, 2026) and earlier than the held live capture (December 9, 2026). It is the only capture of this page in any held index that falls in that gap. Its digest, HUXL34F6LU2GV2JHCQKBRYVVPT4B7PBB, matches no Wayback digest, which proves only that its bytes differed, for the reasons given in Section 4A. Its text is not held, and this report makes no claim about its contents, including no claim about whether any name was or was not on the page that day.
3. Not found: no other Common Crawl index file held by Lane CG contains a row for this URL. A search of all held files in `cc-index/` for this URL's rows returned only the three files in the table. Lane CG ran no domain wildcard query for sangamonil.gov (documented in its own report as not reached), so held Common Crawl data says nothing about subpages, images, or any other URL form for this site. The singular `cold-case` variant in Section 5, for example, was never queried in Common Crawl in held data: not found there means not searched there, and this report states it that way.

## 7. Capture by capture: what changed, when, in what words

The honest version, which is short:

| When | What held data actually shows | Label |
|---|---|---|
| April 7, 2023 to August 11, 2026 | 26 Wayback captures, all index only. Bytes differed every time (26 distinct digests). One capture, February 7, 2026, was a 302 redirect instead of a page. No words from any of these captures are held, so no word change can be stated for any of them | Documented (index); not found (any text change) |
| February 22, 2024 | Common Crawl indexed the same capture moment and digest as Wayback capture 7 | Documented |
| At some point on or after April 15, 2024, and on or before December 9, 2026 | The Bianco entry gained, or already carried, an update sentence recording that her remains were located April 15, 2024. The sentence is present in the December 9, 2026 held text. No held text dates its addition any tighter | Documented (present in held text; event date inside the text); not found (date of the edit) |
| December 14, 2023 to November 7, 2025 | The page's eight case images were crawled under the Cold Cases image folder, per the Lane CL dump. No ninth case image appears at any of those dates | Documented (index rows); analysis (stability inference, Section 5) |
| December 24, 2025 | A singular `cold-case` URL form returned a 302, per the Lane CL dump. Target not held | Documented (index only) |
| November 15, 2026 | Common Crawl captured the page, digest unlike any Wayback digest, length 27,803. Text not held | Documented (index only) |
| December 9, 2026 | The page was captured in full three ways (two HTML fetches, one live PDF, plus a print of one HTML fetch). The two HTML fetches differ only in three per request server tokens; visible text identical. The live PDF matches that text case for case and word for word, apart from print rendering of link targets. The page lists eight cases, in the order and words given in Sections 2 and 3, and does not list Norma Lipskis | Documented (full diff run in this round) |

No other change, addition, removal, or rewording of this page is documented in held data. In particular, held data does not show a case ever being added to or removed from this page, in either direction, at any date.

## 8. Answer restated, with its limits

Documented: in the only text version of the Sangamon County Sheriff's Office Cold Cases page that the investigation holds, captured December 9, 2026 and verified three ways in this round, Norma Lipskis does not appear. The page lists eight cases, none of them hers, none of them from Rochester, and none of them from 2013.

Documented: no held archive index contradicts that picture. The held Lane CL full domain dump contains no Lipskis URL, no Lipskis case image, and no cold cases detail page for anyone; its Cold Cases image set is exactly the eight listed cases. Held Common Crawl index data adds two captures of the same page and no variant pages.

Not found, and not claimable from held data: the contents of the 26 Wayback captures and the 2 Common Crawl captures. If she was ever on this page on one of those 28 capture dates, held data cannot show it, because no payload for any of those captures is held. Closing that gap would require downloading those payloads, which this item's scope expressly forbade. That is the one open road this report leaves, and it is named here so it is not mistaken for a negative already proven.

## Sources checked in this round (all held, all read directly)

1. `round-10-exhaustion/lane-bu-wayback/evidence/cdx-sangamonil-cold-cases.txt`
2. `capture-pass-2026-12-09/bulk-c/wayback-cdx-json/cited-sangamonil-cold-cases.json`
3. `capture-pass-2026-12-09/bulk-c/wayback-cdx-json/cited-www-sangamonil-cold-cases.json`
4. `round-12-back-rooms/lane-cl-metadata-document-back-rooms/evidence/cdx-sangamonil.gov.txt` and `cdx-summary.txt` in the same folder
5. `round-3-back-roads/lane-v-other-years-other-towns/evidence/01-sangamon-sheriff-cold-cases.html` and `01-sangamon-sheriff-cold-cases-pdf-print.pdf`
6. `round-4-leads/lane-ac-money-systems/evidence/07-sheriff-cold-cases-page.html` and `07b-sheriff-cold-cases-page-TEXT-CAPTURE.txt`
7. `capture-pass-2026-12-09/scso-cold-cases-page-live.pdf`
8. `round-12-back-rooms/lane-cg-other-archives/evidence/cc-index/prefix-280ae799c7-CC-MAIN-2024-10.json`, `prefix-280ae799c7-CC-MAIN-2026-47.json`, `prefix-f44d7451ef-CC-MAIN-2026-47.json`, `prefix-map.txt`, and `cc-harvest-summary.txt`, plus the Lane CG lane report for its method and coverage counts
9. Lane V and Lane AC lane reports and evidence indexes, for capture dates and provenance of files 5 and 6 (reported items, as labeled above)
