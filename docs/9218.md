# Lane C Report: Photo Gallery Payloads and Police Beat Gaps

Round 14, Lipskis murder investigation, Atlas Gate Publishing. Lane run December 10, 2026 (America/Chicago). Output folder: this folder only. Metadata for every filed capture is in `metadata.tsv` (67 capture rows plus the header), with a relevance column added under the Round 14 additions. Labels used: Documented means in a payload or index response saved in this lane; Reported means an earlier held lane record states it; Not found means searched by the routes stated and not located.

Walls honored: nothing was sent, no email, no FOIA, no spending, no contact with any person, no posting anywhere. Downloads were direct shell fetches of archival payloads and index responses from web.archive.org, and index queries to index.commoncrawl.org. Nothing under the tipster materials folder was opened. No person in any image is identified in this report beyond the names already in the public filenames and captions.

## Item 1: The 23 gallery images (Round 13 class B)

Source of the seed rows (Documented): `round-13-held-data/item3-lead-triage.tsv`, class B rows on rochesterilpolice.com naming Henton in a PhotoGallery path, 23 rows, and `round-13-held-data/item3-lead-triage.md` Section 3, which assigned class B to every URL naming Henton and marked these 23 as INDEX ONLY, payload owed. One correction to the task framing, stated plainly: the timestamps in the TSV are Wayback CDX timestamps from the held Lane CL and Lane BU CDX dumps, not Common Crawl rows, and the TSV carries no WARC filename, offset, or length fields. The Common Crawl route was therefore run as an index lookup first (below), and the payloads were then held from the Wayback Machine, an archival payload route the task expressly allows.

### Common Crawl route, tried first and widened

Documented from the query logs (error bodies were not filed as captures; see Exclusions):

* Exact URL queries for rows 1 to 7 (the 2014, 2015, and 2016 rows), each against the four Common Crawl collections nearest its timestamp (26 response files in total before the run was stopped for repeated gateway failures). Every response was an error body: HTTP 404 (that collection holds no capture of the URL) or HTTP 504 (gateway time out). No index row was returned for any of them.
* Widened route, per the depth addition: exact URL queries for the four distinct underlying gallery files (the 4679704 Patterson file, the 4652079 Officer file, the 4652079 HentonWEB file, and a guessed direct path for the 4680600 Patterson file) against CC-MAIN-2015-35, CC-MAIN-2017-09, CC-MAIN-2019-13, and CC-MAIN-2022-33 (16 queries). Results: HTTP 404 in five cases (no capture in that collection), HTTP 502 or 504 or a dropped connection in the other eleven. Zero Common Crawl index rows for any gallery URL were returned by any query.
* Conclusion: no WARC filename, offset, or length for these images exists in any Common Crawl response this lane could obtain, so no byte range fetch from data.commoncrawl.org was possible. The next archive was then taken, per the depth addition: the Wayback Machine, whose CDX rows are the seed rows themselves.

### Wayback payload results, per image

All 23 payloads were fetched from `https://web.archive.org/web/<timestamp>id_/<seed URL>` and are filed in `images/`. Thirteen are real JPEG images, verified with the file command and PIL dimensions. Ten (all of the August 22, 2022 handler rows) are not images: the Wayback CDX already listed those captures as text/html (Documented, held Lane BU CDX file), and each payload is a gzip served copy of a generic domain resources page whose visible title is "rochesterilpolice.com - rochesterilpolice Resources and Information." They are filed as `.html.gz` and labeled borderline in the metadata, because they prove only what that URL served in 2022. Decompressed copies were made for inspection and then removed; the gz payloads are the held captures.

Distinct image payloads (Documented, by SHA-256): the 13 JPEG captures carry only six distinct payloads. The Patterson thumbnail (4,798 bytes, 120 by 120) is byte identical in rows 1, 2, 7, 8, and 10. The Patterson full image (188,346 bytes, 1920 by 1440) is byte identical in rows 4, 9, and 13. The Officer thumbnail (4,979 bytes, 120 by 120) is byte identical in rows 3 and 6. The remaining three are singletons: Officer full (89,534 bytes, 303 by 339), HentonWEB thumbnail (5,992 bytes, 120 by 120), and HentonWEB full (349,938 bytes, 1200 by 1800). This matches the held Wayback CDX digests, which already showed one shared digest for the Patterson handler rows and one for the Officer handler rows (Reported, Lane BU CDX file).

What the images show, stated only as far as the public filenames and page context describe it: the Patterson files are the department photo gallery file named "Patterson Henton Active Shooter.jpg," held at thumbnail size (120 by 120, the ResizeImage handler form with m=120) and at full size (1920 by 1440, the direct PhotoGallery file form). The Officer files are the gallery file named "Officer Henton.jpg," at thumbnail size and at 303 by 339. The HentonWEB files are the gallery file named "HentonWEB.jpg," at thumbnail size and at 1200 by 1800. No content description beyond the filenames and forms is offered, and no inference about any person's duties, assignments, or presence anywhere is drawn.

| Row | Wayback timestamp | File in images/ | Result | Dimensions or payload type |
|---|---|---|---|---|
| 1 | 20140911185144 | img-01-20140911185144-3880055-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 120 by 120 |
| 2 | 20150905064226 | img-02-20150905064226-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 120 by 120 |
| 3 | 20150905065933 | img-03-20150905065933-4652079-Officer-Henton.jpg | Fetched, JPEG | 120 by 120 |
| 4 | 20150905085744 | img-04-20150905085744-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 1920 by 1440 |
| 5 | 20150905094626 | img-05-20150905094626-4652079-Officer-Henton.jpg | Fetched, JPEG | 303 by 339 |
| 6 | 20160810032534 | img-06-20160810032534-4652079-Officer-Henton.jpg | Fetched, JPEG | 120 by 120 |
| 7 | 20160810061314 | img-07-20160810061314-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 120 by 120 |
| 8 | 20161210143245 | img-08-20161210143245-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 120 by 120 |
| 9 | 20170213191240 | img-09-20170213191240-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 1920 by 1440 |
| 10 | 20181007122311 | img-10-20181007122311-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 120 by 120 |
| 11 | 20181007135127 | img-11-20181007135127-4652079-HentonWEB.jpg | Fetched, JPEG | 120 by 120 |
| 12 | 20190325102712 | img-12-20190325102712-4652079-HentonWEB.jpg | Fetched, JPEG | 1200 by 1800 |
| 13 | 20190325144115 | img-13-20190325144115-4679704-Patterson-Henton-Active-Shooter.jpg | Fetched, JPEG | 1920 by 1440 |
| 14 | 20220822003201 | img-14-20220822003201-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 15 | 20220822003203 | img-15-20220822003203-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 16 | 20220822003204 | img-16-20220822003204-3871021-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 17 | 20220822003204 | img-17-20220822003204-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 18 | 20220822003205 | img-18-20220822003205-3871021-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 19 | 20220822003220 | img-19-20220822003220-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 20 | 20220822013947 | img-20-20220822013947-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 21 | 20220822014001 | img-21-20220822014001-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 22 | 20220822020452 | img-22-20220822020452-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |
| 23 | 20220822020455 | img-23-20220822020455-4680600-Patterson-Henton-Active-Shooter.html.gz | Fetched, not an image | gzip HTML, generic domain page |

Item 1 status: Captured. The payload debt from Round 13 is closed for all 23 rows, with the source correction noted above.

## Item 2: The 2013 Police Beat gaps (Round 12 register leads 44 to 46)

### Already held, not duplicated

Documented, from `round-10-exhaustion/lane-bu-wayback/evidence/`: Lane BU already holds all eight 2013 Police Beat posts from their September 6, 2015 captures: January 2013, February and March 2013, June 2013, July 2013 (with the 6 Willimantic entry of 07/25/13), August 2013, September 2013, October and November 2013, and December 2013 (files named `capture-rpd-*-2013-police-beat-20150906.html`), plus the July 2013 Willimantic extract. None was downloaded again. Lane BU also holds the full domain CDX sweep `cdx-rochesterilpolice.com.txt`, which this lane used as the baseline index and then rechecked with fresh CDX queries.

### Lead 44, the 2008 to 2012 Crime Stats page: CLOSED, captured

Documented, new breadcrumb that settles the route: in the held beat pages and in the beat payloads downloaded in this lane, the department site menu item titled "2008-2012 Crime Stats" links directly to `/Websites/rpd/images/Crime-Bar-Chart-2008-2012.pdf`. The stats page is the chart PDF itself; there is no separate HTML stats page to find. CDX slug queries for `crime-stats`, `2008-2012-crime-stats`, `crime-statistics`, and `2008-2012-crime-statistics` each returned an empty response (filed in `cdx/`), which fits a menu link that points at a PDF.

Captured: `beats/crime-bar-chart-2008-2012-20140725041357.pdf` (98,215 bytes, verified PDF, SHA-256 in metadata.tsv), from the July 25, 2014 capture. The fresh CDX requery for the PDF URL (filed as `cdx/cdx-pdf-crime-bar-chart-retry.txt`) shows seven captures, July 25, 2014 to October 19, 2016, all with the same digest, so the chart never changed across those captures. Extracted text is filed beside the PDF. Documented content: bar charts for 2008 to 2012 covering burglary (11 in 2008, 9 in 2010, 3 in 2012, with 32 and 35 shown at the chart tops for the middle years as extracted), theft, identity theft and forgery, criminal damage, battery, assault, traffic warnings (258 in 2008 rising to 1,344 and 1,122 in the last two years shown), citations, and crash reports (53 in 2008, 37, 45, 34, and 41 across the period as extracted). The chart carries no homicide series and no case content; it is the department's own pre 2013 baseline, exactly what lead 44 asked for. Widened route also taken: the next stats page, `2015-crime-stats` (captured August 17, 2018, filed in `beats/`, with six CDX captures documented in `cdx/cdx-2015-crime-stats-retry.txt`), was downloaded and searched; it contains no occurrence of Lipskis, Willimantic, or homicide. Labeled borderline in the metadata.

### Lead 45, April and May 2013 beats: CLOSED as a documented negative, Not found

Routes tried, in order, with the widening the depth addition requires:

1. Held full domain CDX sweep (Lane BU): no April 2013, May 2013, or combined April and May slug of any form appears among the 1,138 collapsed URLs.
2. Fresh Wayback CDX slug queries, each retried until a real answer returned (the first round met repeated HTTP 503 responses from the CDX service; the retry round returned true empty responses, filed in `cdx/`): `april-2013-police-beat`, `may-2013-police-beat`, `april-and-may-2013-police-beat`, `march-and-april-2013-police-beat`, and `may-and-june-2013-police-beat`. Every one returned zero rows.
3. Widened to the site itself: the department's own Police Beat index page (captured July 25, 2014, filed as `beats/police-beat-index-20140725040016.html`) and all five of its archived pagination captures from September 2015 (filed as `beats/police-beat-paginate-1` to `5`). Page 3 of the pagination lists the complete 2013 sequence the department itself published: January 2013, February and March 2013, June 2013, July 2013, August 2013, September 2013, and October and November 2013, with December 2013 on page 2. No April 2013 or May 2013 beat appears anywhere in the department's own listing.
4. One route failed and is recorded as failed, not as a negative: the domain wide CDX filter queries (all police beat URLs, all stats and crime URLs, and the dated 2013 post path) returned HTTP 503 from the CDX service in every attempt. No conclusion rests on them; conclusions 1 to 3 stand on the held sweep, the slug retries, and the site index.

Conclusion (Documented): April and May 2013 have no Police Beat post in the Wayback Machine and none in the department's own beat index. The 2013 beat run is complete as published: January to March in two posts, then June to December in six posts, all already held by Lane BU. The gap is a gap in the department's own publishing, not a gap in the archive pull.

### Lead 46, the 2012 and 2014 beats: CAPTURED, with two sub gaps documented

Captured in this lane (all in `beats/`, Wayback payloads, extracted text filed beside each HTML file, every file searched for Lipskis, Willimantic, and homicide):

* 2012 beats (4 posts): January and February 2012, March and April 2012, May and June 2012, and July and August 2012, all from their September 2015 captures.
* Two no year posts that sit in the department's beat sequence immediately before the 2012 run: September and October (entry dates run into November 14, 2011) and November and December (posted January 11, 2012, and held in two captures, the dated path form of January 31, 2012 and the plain slug form of September 8, 2015). They are filed with the no year note in the metadata and give the run up months before 2012.
* 2014 beats (11 posts): January, February, March, April, May, July, August, September, October, November, and December 2014, from their 2015 captures.

Search results (Documented): no 2012 or 2014 beat contains the word Lipskis or the word homicide. One Willimantic hit exists, in the January 2014 beat: an entry dated 01/11/14 reporting that a person building a house on Willimantic was told by a neighbor that a truck sat in that driveway for about ten minutes at about 3:00 a.m., and that an officer went to the house with the complainant. That is a different house, a different date, and a construction site report; it is not the case address entry of July 25, 2013. It is labeled borderline in the metadata and is reported here only so the hit is on the record. The Police Beat index page itself contains two Willimantic and one homicide occurrence, both inside its excerpt of the already held July 2013 beat, so they add nothing new.

Sub gaps (Not found, routes stated): September to December 2012 beats. Fresh CDX queries for `september-2012-police-beat`, `october-2012-police-beat`, `november-2012-police-beat`, `december-2012-police-beat`, and `september-and-october-2012-police-beat` each returned zero rows (filed in `cdx/`), and the department index pagination jumps from July and August 2012 (page 3) to January and February 2012 (page 4) with no later 2012 post listed, the same publishing pattern as the April and May 2013 gap. June 2014 beat: CDX queries for `june-2014-police-beat`, `june-and-july-2014-police-beat`, and `may-and-june-2014-police-beat` each returned zero rows, and pagination page 2 lists May 2014 and August 2014 with no June or July title between them in the listing, although a July 2014 post does exist as its own capture and is held in this lane. June 2014 therefore stands as Not found in the archive and absent from the department's own index listing.

Item 2 status: lead 44 closed with the payload held; lead 45 closed as a documented negative; lead 46 closed for the posts that exist (15 monthly posts captured in this lane, plus the 2 no year posts), with the September to December 2012 and June 2014 absences documented the same way.

## Captured, Not found, Walled: the summary the task asked for

Captured (files): 23 gallery payloads (13 JPEG images, 10 gzip HTML handler captures) in `images/`; the 2008 to 2012 crime bar chart PDF, the 2015 crime stats page, the Police Beat index page, five beat index pagination pages, and 17 beat posts in `beats/` (with extracted text beside each); 18 Wayback CDX responses in `cdx/`. All 67 captures are rowed in `metadata.tsv` with bytes, SHA-256, capture time, and a relevance note.

Not found (routes tried): any Common Crawl index row for any of the 23 gallery URLs (42 exact URL queries across year matched collections; answers were 404 where the service answered, and gateway errors elsewhere); April and May 2013 beats (held sweep, five slug CDX queries, the department's own index and pagination); September to December 2012 beats (five slug CDX queries, the department index); a June 2014 beat (three slug CDX queries, the department index); any separate HTML crime stats page (four slug CDX queries, and the menu link evidence showing the stats item is the PDF).

Walled: no sends, no FOIA, no spending, no contact, no posting, nothing opened under the tipster materials folder, and no identification of any person in an image beyond the public filenames.

## EXCLUSIONS (not filed, for audit)

Per the Round 14 additions, items judged to carry no case relevance, or carrying no data at all, were not filed as captures:

1. Common Crawl index attempt files, 42 in total (26 from the exact URL pass over rows 1 to 7, 16 from the widened direct file pass). Source: index.commoncrawl.org collection index endpoints. Why excluded: every file contained only an error body (HTTP 404 no capture in that collection, or HTTP 502 or 504 gateway failure, or a dropped connection), not index data. A file with no data in it is not a capture. The queries themselves are listed in Item 1 so the route stays auditable. The files were deleted from this folder after the results were recorded.
2. Wayback CDX error responses, 10 in total (3 domain wide filter queries and 10 first round slug queries). Source: web.archive.org CDX API. Why excluded: each contained only an HTTP 503 or a time out error note, not CDX data. Every one of those queries was retried until a real response returned, and the real responses are the ones filed in `cdx/` and rowed in the metadata.
3. Decompressed HTML copies of the ten 2022 handler payloads. Why excluded: byte derivatives of the filed `.html.gz` payloads, made only to inspect the content; keeping both copies would double count one capture. The gz payloads are filed and rowed.

No captured payload was excluded on relevance grounds. Every payload that returned real data was kept, with the borderline ones labeled borderline in the metadata relevance column (the gallery images, the 2022 handler captures, the January 2014 Willimantic entry's file, and the 2015 crime stats page).

## New breadcrumbs

1. Documented: the "2008-2012 Crime Stats" menu item is a direct link to the chart PDF. Any future hunt for a stats HTML page on this domain is a dead end; the PDF is the page.
2. Documented: the department's beat publishing has real holes that are the department's own, not the archive's: no April or May 2013 post, no September to December 2012 post, and no June 2014 post, each checked against both the archive index and the department's own beat index. Any incident level question for those months has no beat source and would be a records question, not an archive question.
3. Documented: the 13 JPEG gallery captures reduce to six distinct payloads, and the handler (m=120) and direct file forms of the same gallery photo are byte identical across capture years, so the gallery files did not change between 2014 and 2019 in the captures held.
4. Documented: by August 22, 2022 the gallery handler URLs served a generic domain resources page, not images, which dates the end of the gallery as an image source on that domain in the archive record.
5. Documented: the January 2014 beat's Willimantic entry (a construction house, a truck in a driveway at about 3:00 a.m., reported 01/11/14) is the only other Willimantic street entry in the 2012 and 2014 beats. It is not tied to the case by anything in the text, and this lane ties it to nothing; it is on the record only because a case term search found it.
