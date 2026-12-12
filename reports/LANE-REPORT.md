# Lane A Report: Cold Cases Payload Pass and Sheriff News Index (Round 14)

Investigation: the Henton Lipskis homicide. Lane run December 10, 2026 (America/Chicago).
Scope honored: nothing sent, no email, no FOIA, no spending, no contact with any person, no posting or reacting anywhere. Nothing under the protected tipster folder was opened. The tipster is not named anywhere in this report or in any file this lane produced.
Labels: Documented means in a payload held by this lane and checked directly. Reported means a held record from an earlier round states it. Not found means searched in the material named and not located there. Analysis means inference, labeled as such.
Every capture is logged in metadata.tsv in this folder, with file name, source, capture time, title as shown, byte count, SHA-256 hash, and a relevance note. Borderline captures were kept and are labeled borderline in that note.

## Headline result

Documented: Norma Lipskis does not appear in any capture of the Sangamon County Sheriff's Office Cold Cases page, at any date, in any archive this lane pulled. The word Lipskis occurs 0 times in each of the 28 payloads now held (26 Wayback captures, April 7, 2023 to August 11, 2026, plus 2 Common Crawl captures, February 22, 2024 and November 15, 2026). The standalone word Norma occurs 0 times in each. The word Rochester occurs 0 times in the case content of every capture. The page's case list grew from 2 cases to 8 cases across 2023 and 2024, in four additions this lane can now date by bracket, and she was not any of the additions. The full capture by capture record is in cold-cases-diff-table.md in this folder.

Documented: on the Sheriff news surface, no release held or enumerated by this lane touches the case, the Henton matter, or cold cases. The Sheriff's own Press Releases page serves an empty content pane in its page code (see Item 3, Walled), and the county News Articles index, which is where Sheriff releases in fact appear on this site, carries no case item in its first page of 20 releases (May 13, 2026 to November 10, 2026) and none in the three older Sheriff releases this lane captured (January 17, 2025, September 16, 2025, November 20, 2025).

## Item 1: The 26 Wayback payloads of the Cold Cases page

Captured: all 26 payloads, downloaded from web.archive.org in raw (id_) form and held in the wayback subfolder as wayback-01 through wayback-26, named by capture timestamp. All 26 downloads returned the page (HTTP 200 on retrieval). Visible text was extracted from each and held in the text subfolder, with the case content isolated in the text/content files. Consecutive capture diffs were run on the case content only, so site navigation changes cannot masquerade as case changes. The diff output is held as text/consecutive-content-diffs.txt and summarized in cold-cases-diff-table.md.

Documented, the additions, each bracketed by the last capture without it and the first capture with it:
1. Patricia Abu-Tayeh (Danner) added between April 7, 2023 and June 5, 2023. The April 2023 capture lists only two cases, Mike Schmidt and Michelle Bianco.
2. Marianne "Misty" Pippenger added between June 9, 2023 and December 6, 2023.
3. Michael E. Dunn, Brenda S. Bottoms, and Louis Silotto added, and the Bianco entry gained its update sentence recording that her remains were located April 15, 2024, all between February 22, 2024 and May 20, 2024.
4. H. W. "Dick" Buecker added between May 23, 2024 and July 26, 2024, completing the current list of eight.
From July 26, 2024 to August 11, 2026, no capture shows any change to the case content at all (0 changed lines in every consecutive diff). One exception that is not a change: capture 26 (August 11, 2026) carries a 5 byte corruption in its archived bytes inside one Buecker sentence, where every other capture has a plain space. Documented in the raw bytes of the held payload. The Common Crawl capture of November 15, 2026 carries the same sentence clean, which confirms the corruption sits in that one capture's bytes, not on the page.

Documented, on capture 21 (February 7, 2026, www host): the Round 13 held index row records status 302 for this capture. The payload this lane retrieved by following that capture is the full page with the same 8 cases and no content change. The redirect behind the 302 row did not hide a different list.

Widened routes run before closing this item:
1. Term widening: beyond Lipskis and Norma, the case content of every capture was searched for Rochester and for Henton. Both occur 0 times in every capture. A Rochester case under any other name would have surfaced on the Rochester search. Not found.
2. Spelling and address variant: the singular address, cold-case in place of cold-cases, which Round 13 found as a single index row (December 24, 2025, status 302), was downloaded. Documented: it redirects to the Sheriff section landing page (archived target capture dated January 18, 2026), not to a second case list. Lipskis count in that payload: 0. Held as wayback/wayback-variant-singular-cold-case-20251224091404.html.
3. Archive widening: the two Common Crawl payloads (Item 2) were folded into the same diff sequence, so the verdict rests on two independent archives, not one.

Not found: any capture of this page earlier than April 7, 2023 in the held index rows, and any version of the page, in any capture, carrying the victim. Whether she appeared on a Sheriff cold case page before this URL's capture run begins in April 2023 is not answered by this lane's material and is not claimed either way.

Walled: nothing in this item hit a wall. No login, CAPTCHA, or form stood in the way of any of the 26 downloads.

## Item 2: The 2 Common Crawl payloads

Captured: both payloads, fetched by byte range from data.commoncrawl.org using the exact filename, offset, and length in the Round 13 held index rows, and held in the commoncrawl subfolder:
1. cc-20240222132920.warc.gz (26,167 bytes; CC-MAIN-2024-10; offset 528360794, length 26167). Its decompressed WARC text is held beside it. Documented: its case content is identical to Wayback capture 7 of the same timestamp (0 changed lines), matching the Round 13 finding that the two archives share the timestamp and the content digest. Lipskis 0, Norma 0.
2. cc-20261115065940.warc.gz (27,803 bytes; CC-MAIN-2026-47; offset 449671656, length 27803). Documented: it lists the same 8 cases in the same words as the August 11, 2026 Wayback capture. Lipskis 0, Norma 0. This capture closes the last gap in the run: it is the only capture of the page between the last Wayback capture (August 11, 2026) and the live capture held by earlier lanes (December 9, 2026), and it shows the list unchanged inside that gap.

Not found: any Lipskis or Norma occurrence, and any ninth case, in either payload.
Walled: nothing. Both byte range fetches returned exactly the byte counts the index rows promise (HTTP 206), which itself corroborates the offsets.

## Item 3: Sheriff's Office news and releases index, live enumeration

Routes taken, in order, because the first routes were thin and the item was widened before closing:
1. A web search for the Sheriff news surface surfaced the county News Articles index. Its first page was read live through the browser tool and its page code was downloaded and held (sheriff-news/news-index-p1.html, the Massey Commission path instance, ArtMID 10068).
2. The Sheriff section's own page code was downloaded (sheriff-news/sheriff-main-page.html), and its navigation gave the office's own releases index: Press Releases, under Transparency Portal. That page was read live through the browser tool and its page code was downloaded and held (sheriff-news/sheriff-press-releases-page.html). Documented: in the served page code the content pane under the Press Releases heading is empty. No release list, no article links, and no document links render in the page as served. The only "cold case" strings in that file are the site navigation links to the Cold Cases page itself.
3. The canonical County Board instance of the same News Articles index (ArtMID 8871) was downloaded and held (sheriff-news/county-board-news-index.html). It carries the identical first page of 20 articles, which proves the list is one shared county list, not a Sheriff only list.
4. Widening by feed: the RSS form of both module instances was pulled and held (sheriff-news/news-rss-countyboard-mid8871.xml and sheriff-news/news-rss.xml). Documented: the 8871 feed carries only the 10 newest items, all already in the captured first page. The 10068 feed returns a different module's items (Massey Commission releases), none of them a Sheriff release.
5. Widening by search: a search phrased for Sheriff releases on this site surfaced three older Sheriff items in the same index, and all three article pages were downloaded and held: ArticleID 683 (the DOJ memorandum of agreement release, January 17, 2025), ArticleID 797 (harvest season driving release, September 16, 2025), and ArticleID 821 (the Sheriff's App launch release, November 20, 2025, page updated November 16, 2026). A second search phrased with the victim's name against this domain returned no sangamonil.gov result at all; every hit was the Crime Stoppers site, a different surface, already held by earlier lanes and not duplicated here.

The first page of the News Articles index, enumerated in full (date, headline, article address on the County Board instance). All 20 were flag checked against the case terms. None touches the case:

| Date | Headline | ArticleID |
|---|---|---|
| November 10, 2026 | Circuit Clerk's Office to Host Passport Registration Day at Abraham Lincoln Capital Airport | 955 |
| November 4, 2026 | Sangamon County Mental Health Board Announces Upcoming Study Sessions and 2027 Meeting Schedule | 953 |
| October 29, 2026 | Sangamon County Breaks Ground on $16.2 Million Public Health Building Renovation | 949 |
| October 29, 2026 | Sangamon County Accepting Applications for Mental Health Board Vacancy | 948 |
| October 22, 2026 | Public Invited to November 5 Open House on Regional Future Growth Plan | 945 |
| September 23, 2026 | Sangamon County Board Vacancy in District 16 | 939 |
| September 22, 2026 | Sangamon County State's Attorney and Law Enforcement Announce 23 Gang-Related Indictments | 938 |
| September 21, 2026 | LIHEAP 2026-2027 Program Year | 596 |
| September 15, 2026 | Circuit Clerk's Office to Host Passport Registration Day at Lincoln Library | 936 |
| September 2, 2026 | Sangamon County Moves Forward with BOS Center Expansion | 933 |
| September 1, 2026 | Sangamon County Board Hosts Opening Reception for New Springfield Art Association Exhibit | 932 |
| July 8, 2026 | Circuit Clerk's Office to Host Passport Registration Day at Chatham Area Public Library | 913 |
| June 12, 2026 | Sangamon County Sheriff's Office Accepting Applications for Citizen Police Academy | 908 |
| June 11, 2026 | County Board Recognizes Court Security Officers and Civilian for Life-Saving Response | 907 |
| June 2, 2026 | Sherman Public Library and Sangamon County Circuit Clerk's Office Offer Convenient Passport Registration Day | 904 |
| June 2, 2026 | Candidate Filing Period Closes for November General Election | 902 |
| June 2, 2026 | Property Tax Bills are due on Friday June 5th | 903 |
| May 27, 2026 | Sangamon County Department of Public Health Accepting Applications for Community Garden Plots | 898 |
| May 14, 2026 | Sangamon County Celebrates Opening of New Baseball Exhibits at County Building | 895 |
| May 13, 2026 | Warren-Boynton State Bank and Sangamon County Circuit Clerk's Office Offer Convenient Passport Registration Day | 894 |

Article addresses follow one pattern, shown once in full: https://sangamonil.gov/departments/a-c/county-board/news/sangamon-county-sheriff%e2%80%99s-office-accepting-applications-for-citizen-police-academy?ArtMID=8871&ArticleID=908 (the Citizen Police Academy item). Every other item's address is the same path with its own slug and its ArticleID from the table, and every address is recorded in the held index payload itself.

Flag check, Documented: the terms Lipskis and Henton occur 0 times in every held news file (both index payloads, both feeds, all three article payloads, the Sheriff landing page, and the Press Releases page). The phrase cold case occurs in those files only as the site navigation link to the Cold Cases page. Sheriff items on the first page are the Citizen Police Academy notice (ArticleID 908) and, Sheriff adjacent, the Court Security recognition item (ArticleID 907) and the gang indictments announcement (ArticleID 938). None of them, and none of the three older Sheriff releases captured, mentions the case, any cold case, or Rochester.

Not found: any Sheriff release touching the victim, the Henton matter, or cold cases, in any surface this lane enumerated live. This extends the Round 13 held data negative onto live ground for the surfaces named, with the two limits under Walled.

Walled (two device pass entries, because both need a live browser with JavaScript, which this lane cannot operate):
1. DEVICE PASS, Press Releases page. URL: https://sangamonil.gov/departments/s-z/sheriff/transparency-portal/press-releases . Steps: open the page in the live browser, wait for all modules to finish loading, scroll the full page, and screenshot the whole page. Record whether any release list, document list, or viewer renders in the browser that the served page code does not contain. If a list renders, capture every item (date, headline, address) and flag any item touching Lipskis, Henton, or cold cases, and download any flagged item itself. Reason for the pass: the page code held by this lane shows an empty content pane, so either the office publishes nothing on its own releases page, or the list is built by script after load. Only a live browser can separate those two.
2. DEVICE PASS, News Articles load more. URL: https://sangamonil.gov/departments/a-c/county-board/news . Steps: open the page, scroll to the bottom repeatedly to trigger the dynamic loader (the page code names a starting article of 21 and 20 posts per load), and after each load record the new batch of articles (date, headline, ArticleID) until no new batch loads. Work back at least to September 18, 2024, the start of the Crouch administration. Flag any article touching Lipskis, Henton, or cold cases and download any flagged article itself. Reason for the pass: batches past the first 20 load only through JavaScript interaction; direct download returns the first batch only, and both RSS routes returned only recent items.

## New breadcrumbs

1. Documented, with Analysis: the Cold Cases page was actively built during 2023 and 2024. Four additions in about fifteen months (by June 2023, by December 2023, by May 2024, by July 2024) mean someone in the county was selecting cases and writing entries in that window. This case, a 2013 homicide the office itself investigated, was passed over in every one of those additions, before, during, and after Sheriff Crouch took office on the held record (September 2024). The pattern is now documented capture by capture, not inferred from one live reading.
2. Documented: the office maintains a Press Releases page under its Transparency Portal that, as served, publishes nothing on it. Whatever the device pass finds, the contrast is on the record: the transparency surface exists and the releases live instead in the shared county news list.
3. Documented, from ArticleID 821 held by this lane: the Sheriff's App release (November 20, 2025, updated November 16, 2026) states the app carries news updates and non emergency tip submissions. That app feed is a Sheriff surface no lane has examined for case content. It would need a phone or an emulator, so it belongs on a device pass list, not this lane.
4. Documented: two archives corroborate each other at February 22, 2024 (Wayback and Common Crawl, same timestamp, same digest, identical text), which hardens the whole diff: the middle of the run does not rest on one archive's word.

## EXCLUSIONS (considered in this lane, not filed, with reasons)

1. The individual Massey Commission PDF releases linked inside the 10068 RSS feed (for example the July 22, 2025 and May 20, 2025 commission releases). Not filed. They belong to the Massey Commission, a different body, and nothing in the feed text connects them to the Sheriff's releases index, the victim, or cold cases. The feed file itself is filed, as a route record, and is labeled borderline in metadata.tsv.
2. The 17 non Sheriff articles on the news index first page (passport registration days, LIHEAP, board vacancies, and similar county administrative notices), as individual article payloads. Not filed individually. They carry no Sheriff, case, Henton, or cold case content on the index text, and the index payload that lists all of them with dates and addresses is filed, so the enumeration stays auditable without them. The three Sheriff releases among the older search results were filed, as borderline, precisely because they are Sheriff items.
3. jailindex.com roster mirror pages surfaced by the opening web search. Not filed. A third party jail roster mirror, carrying booking lists, no release content, and no connection to the case or to the Sheriff news surface this item covers.
4. Sangamon Sun board committee meeting summary pages surfaced by the Sheriff release search. Not filed in this lane. They are newspaper summaries of board committee meetings, not Sheriff releases, and board paper is covered by other lanes; the search excerpts showed routine Sheriff's Office personnel and travel items only, nothing touching the case.

## Files in this lane

1. wayback/: 26 Cold Cases payloads plus the singular variant payload (27 files).
2. commoncrawl/: 2 WARC payloads and their 2 decompressed text forms.
3. text/: extracted full text, case sections, and case content for all 28 captures, plus search-summary.json (the counts) and consecutive-content-diffs.txt (the diffs).
4. sheriff-news/: the Press Releases page, the Sheriff landing page, both News Articles index instances, both RSS feeds, and the 3 captured Sheriff article pages (8 files).
5. cold-cases-diff-table.md: the capture by capture diff table.
6. metadata.tsv: 128 rows (header plus 127 captures and derived files), each with source, capture time, title, bytes, SHA-256, and a relevance note.
