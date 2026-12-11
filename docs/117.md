# Lane H: Metadata and Archives

Atlas Gate Publishing, Henton and Lipskis investigation, Round 2 deep dig
Lane H only: file metadata, feed metadata, web archives, and domain paper. No Round 1 substance is redone here.
Run December 9, 2026 (CST). Nothing was sent anywhere. No live browser or portal session was used; every route below is a public file, a public feed, a public archive index, or a public registry query.

Labels used throughout: Documented means read directly in the file, feed, archive index, or registry record named. Reported means stated by a named source and not read in the underlying record here. Alleged in a source means a source asserts it without proof in hand. Not found means searched by the method named and not returned; it is a scoped result, not proof a thing does not exist.

Standing caution: nothing in this lane states or implies that any person was involved in the death of Norma J. Lipskis. Metadata can fix when a file was made, saved, published, or captured. It cannot place any person anywhere.

Raw outputs saved in this folder: raw-ffprobe-podcast.json, raw-mht-headers.txt, raw-rss-feed.xml, raw-rss-ep55-extract.txt, and the raw-cdx-*.json files, one per Wayback query.

## Task 1. File metadata

Tools: exiftool was not installed on this machine (checked, not found). Extraction was done with ffprobe, pdfinfo, direct atom parsing in Python, and direct header parsing of the MHT files. That substitution changes nothing about what the files carry; every tag present in the audio file was enumerated two ways (ffprobe and a manual atom walk).

### 1.1 The podcast audio file

File: lane-a-lipskis-case/podcast-episode-55-norma-lipskis.m4a, 56,423,911 bytes.

Documented, every embedded tag in the file, complete list:

- Container: QuickTime / MOV family, major brand "M4A ", minor version 512, compatible brands "M4A isomiso2".
- Stream: one audio stream, AAC LC, 44,100 Hz, stereo, 128,000 bits per second nominal, language "und", handler name "SoundHandler".
- Duration: 3,488.792 seconds, which is 58 minutes, 8.79 seconds.
- Chapters: none. The chapter list is empty.
- Cover art: none. There is no attached picture stream.
- The one and only metadata item in the file's metadata block (the ilst atom inside udta/meta) is the encoder tag, in full: "Lavf58.42.101". ffprobe reports the same value as the format tag "encoder". There is no other tag.
- Not found in the file, each checked by name: no title tag, no artist tag, no album tag, no date or year tag, no description tag, no comment tag, no track number, no podcast GUID, no episode URL, no iTunes extension fields, and no XMP block.
- Container timestamps: the creation and modification fields in the movie header (mvhd), track header (tkhd), and media header (mdhd) are all zero, which renders as the MP4 epoch date of January 1, 1904. Zeroed header dates are the standard output of the FFmpeg muxer. There is no real date hidden in this file.
- Filesystem timestamps on the local copy (birth and modify, December 10, 2026, 01:59 UTC, which is December 9, 2026, 7:59 p.m. CST) record when this copy was written to this machine's disk in the course of the investigation. They are not properties of the episode.

What this proves and what it does not prove:

- Documented: the encoder string identifies the muxer library as Lavf, the FFmpeg libavformat library, version 58.42.101. That library version shipped in the FFmpeg 4.3 series (2020). Anchor's staging pipeline is known to produce files of exactly this form, and the feed enclosure in Task 2 points at an Anchor staging file. The tag is consistent with the file being the platform processed file rather than a file exported from a home editor with rich tags, but the tag alone does not prove which program or which account produced it, because anyone running FFmpeg with the same library produces the same string.
- Documented: the file carries no internal date at all. Nothing inside the audio file states when it was recorded, edited, or uploaded. Any date for this episode has to come from outside the file, and Task 2 supplies it from the feed.
- Documented: the duration inside the file, 58 minutes 8.79 seconds, matches the feed's stated duration of 00:58:08 and rounds to the 58 minutes 9 seconds the directories printed in Round 1. The file in hand is the full episode length, not a clip.

### 1.2 The two MHT page saves Terry supplied

Both saves are Blink (Chromium) single file page saves. The copies in ~/workspace/user/files/ and the copies already filed in Lane A and Lane C are byte identical, verified by SHA-256: the giglio save hashes to 6a50ca4e087be98cfda9cae57fd859065b2c633b543f1a7b8b4d2e41c2f94941 in both places, and the Spotify save hashes to a487c1ec327c03e9ca7ea37a0ac7341694553e72644180d4c9011db3ed3a95f2 in both places. Documented.

The giglio save (Andrew_James_Henton___Rochester_Police_Department___Brady_List_51_2mno.mht, 2,104,608 bytes):

- Documented, MHT header: From: <Saved by Blink>. Snapshot-Content-Location: https://giglio-bradylist.com/individual/andrew-james-%20henton. Subject: "Andrew James Henton | Rochester Police Department | Brady List". Date: Thu, 10 Dec 2026 01:52:11 GMT, which is Wednesday, December 9, 2026, 7:52:11 p.m. CST. That is the moment the page was saved, and it matches the Lane C addendum time of 7:52 p.m.
- Documented, inside the saved page's own head, meta tags the site itself served: generator "Drupal 11 Quantum v4.0.0 by Level Playing Field Solutions"; author "The Brady List by Level Playing Field Solutions"; og:type "profile"; og:url the same individual page URL.
- Documented, the significant find in this lane: the saved page carries two timestamps that do not appear in the page's visible text, which is why Lane C, reading the body, found no date on the page. They are Open Graph article properties served in the head: article:published_time "2024-10-03T09:26:51-0700" and article:modified_time "2024-10-30T23:54:57-0700", with og:updated_time repeating the modified value. In plain terms, the site's own content system stamps this profile page as first published on October 3, 2024 and last modified on October 30, 2024.
- What that proves and what it does not prove. Documented: those are the Drupal node's own publish and modification stamps, carried in the page Terry saved on December 9, 2026. They show the profile page existed on the site by October 3, 2024 at the latest on the site's own paper, and that the node was touched again on October 30, 2024. Not proven: a modification stamp does not say what changed; on a templated profile site a modification can be a field edit, a template pass, or a bulk update. Neither stamp is a Brady listing date, a disclosure date, or a prosecutor action of any kind, and neither stamp says anything about the page's content, which Lane C read in full: the page states there are no records of previously disclosed Brady material available for him. The stamps date the web page. They do not date any event in any prosecutor's office, and they do not convert a profile page into a listing.

The Spotify save (__55_Norma_Lipskis___Listen_to_the_Podcast_on_Spotify_52_lvmv.mht, 771,572 bytes):

- Documented, MHT header: From: <Saved by Blink>. Snapshot-Content-Location: https://open.spotify.com/episode/43W7DDSi29Se8EDlgLbpTc?autoplay=true. Subject: "# 55 Norma Lipskis | Listen to the Podcast on Spotify". Date: Thu, 10 Dec 2026 01:56:43 GMT, which is December 9, 2026, 7:56:43 p.m. CST. That is the save moment only.
- Documented, inside the saved page's head: og:title "# 55 Norma Lipskis"; og:description "Notorious Escapades · Episode"; the description meta repeats the episode's one sentence description verbatim; and two episode facts embedded as meta properties: music:duration "3489" (seconds, which is 58 minutes 9 seconds) and music:release_date "2025-02-02T21:44:00Z".
- What this proves and what it does not prove. Documented: Spotify's own page for the episode states a release instant of February 2, 2025, 21:44 UTC, which agrees with the feed timestamp in Task 2 to within 11 seconds. The MHT header date proves only when Terry's browser saved the page; it is not an episode date, and no one should cite December 9, 2026 as anything but the save date.

### 1.3 The browser pass PDFs

Folder: lane-g-pre-foia-harvest/browser-pass-2026-12-09/, eight PDFs. pdfinfo was run on every one. The pattern is uniform, so it is stated once and then tabled.

Documented, uniform findings: every PDF has Creator "Chromium" and Producer "Skia/PDF m158", which is Chromium's print to PDF engine. Every PDF's CreationDate equals its ModDate exactly. No PDF carries an XMP metadata stream, custom metadata, form fields, JavaScript, or encryption. Page size is A4 on all eight, including the United States court and state pages, which is a print dialog setting, not a property of the source sites. PDF version 1.4 on all eight.

| File | Title inside the PDF | Creation and modification (UTC) | Same moment in CST | Pages |
|---|---|---|---|---|
| clerk-name-search-henton.pdf | Court Case Information | Dec 10, 2026, 01:58:10 | Dec 9, 2026, 7:58:10 p.m. | 1 |
| clerk-2026TR012793-overview.pdf | Court Case Information | Dec 10, 2026, 01:58:32 | Dec 9, 2026, 7:58:32 p.m. | 1 |
| clerk-2026TR012793-docket.pdf | Court Case Information | Dec 10, 2026, 01:58:48 | Dec 9, 2026, 7:58:48 p.m. | 1 |
| clerk-2024TR011648-overview.pdf | Court Case Information | Dec 10, 2026, 01:59:16 | Dec 9, 2026, 7:59:16 p.m. | 1 |
| clerk-2024TR011648-docket.pdf | Court Case Information | Dec 10, 2026, 01:59:34 | Dec 9, 2026, 7:59:34 p.m. | 1 |
| iletsb-lookup-results-henton.pdf | ILETSB - Officer Lookup | Dec 10, 2026, 01:56:02 | Dec 9, 2026, 7:56:02 p.m. | 2 |
| iletsb-lookup-detail-henton.pdf | ILETSB - Officer Lookup | Dec 10, 2026, 01:56:16 | Dec 9, 2026, 7:56:16 p.m. | 3 |
| sos-spearpoint-tactics-detail.pdf | Business Entity Search | Dec 10, 2026, 02:01:47 | Dec 9, 2026, 8:01:47 p.m. | 2 |

What this proves and what it does not prove:

- Documented: the eight prints were made in one sitting, in a sensible working order (ILETSB first at 7:56 p.m., then the clerk pages, then the Secretary of State page last at 8:01:47 p.m.), and the whole pass sits inside the window the master report's Addendum 2 describes, closing at 8:02 p.m. The PDF metadata independently corroborates the pass's own account of when it happened.
- Documented: the Title field in each PDF is the source page's own HTML title, carried through by the print engine. It corroborates which system each print came from (Clericus Magnus prints title themselves "Court Case Information") and nothing more.
- Not proven by any of this: a print timestamp proves when the page was printed, not when the underlying record was created or last changed at the source. The ILETSB detail PDF's 7:56 p.m. stamp does not date Henton's employment entries; it dates the screenshot of them. The filesystem timestamps on the PDF files (all 02:02:25 UTC) are a later copy or sync moment and differ from the internal stamps, which is exactly why the internal stamps are the ones to cite for the pass.

## Task 2. RSS feed metadata

Feed pulled in full on December 9, 2026: https://anchor.fm/s/ecfad628/podcast/rss, HTTP 200, 112,410 bytes, saved in this folder as raw-rss-feed.xml. The parsed episode 55 item and the full item list are saved as raw-rss-ep55-extract.txt.

### 2.1 Feed level metadata

Documented, from the channel block:

- Title: "Notorious Escapades" (with a trailing space in the feed, a small sign of hand typed show settings).
- Generator: "Anchor Podcasts".
- lastBuildDate: Sun, 06 Dec 2026 23:06:35 GMT. This is the last time the feed document was rebuilt, and it sits six minutes after the newest episode's publication stamp, which is the normal Anchor pattern: the feed rebuilds when an episode posts.
- Self link: https://anchor.fm/s/ecfad628/podcast/rss, matching the URL pulled. A PubSubHubbub hub link is present.
- Author and copyright: Casey Rae. Podcast owner block: name Casey Rae, email NotoriousEscapades@gmail.com. Show description email, in the channel description: semo81@aol.com. (Both addresses are printed in the show's own public feed; they are the show's, not any subject's.)
- Language en, type episodic, explicit true, category Arts / Performing Arts.
- Item count: 100 items in the feed as pulled.
- Show image: a cloudfront URL under staging/podcast_uploaded_nologo whose filename carries an embedded epoch timestamp resolving to December 20, 2025. That indicates the current show artwork file was uploaded around that date, well after episode 55. It is artwork bookkeeping only.

### 2.2 Episode 55, the complete item

Documented, every field in the episode 55 item:

- Title: "# 55 Norma Lipskis".
- GUID: 5557fc3a-82da-40a1-bf40-eb1293a59a26, with isPermaLink="false". This UUID is the episode's permanent feed identity. Directories key off it, and it survives title edits.
- Publication timestamp: pubDate Sun, 02 Feb 2025 21:44:11 GMT, which is February 2, 2025, 3:44:11 p.m. CST.
- Enclosure: url https://anchor.fm/s/ecfad628/podcast/play/97915089/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2025-1-2%2F394153544-44100-2-2365d4c2d05cf.m4a, length 56423911, type audio/x-m4a. The enclosure's play ID is 97915089, and the underlying staging filename decodes to a cloudfront path dated 2025-1-2 with "44100-2" in the name, matching the audio's 44,100 Hz stereo format.
- Link (episode page on the Spotify for Podcasters site): https://podcasters.spotify.com/pod/show/notoriousescapades/episodes/55-Norma-Lipskis-e2uakoh. The trailing code e2uakoh is the episode's Anchor episode identifier.
- Creator: Casey Rae (dc:creator).
- Description and iTunes summary: the same one sentence, "I sit down with Chief Tim Sommers who was first on scene for Norma's case." No longer text exists in the feed.
- iTunes duration: 00:58:08. iTunes episode type: full. iTunes explicit: true. Episode image: the show level image, not episode specific art.
- Not found in the item: there is no itunes:episode element and no itunes:season element for episode 55. The number 55 exists only inside the title text. There is also no transcript element, no chapters element, and no content:encoded beyond the one sentence description.

### 2.3 The decisive cross check: the local audio file is the feed's enclosure file

Documented: the enclosure length, 56,423,911 bytes, equals the local file's size exactly. That alone is suggestive, so this lane downloaded the enclosure from the feed URL and hashed both files. SHA-256 of the downloaded enclosure: 7d676cbf480757125addfd48ce750153ced44ac05d7ac8ff6e57c7712833b591. SHA-256 of the local podcast-episode-55-norma-lipskis.m4a: 7d676cbf480757125addfd48ce750153ced44ac05d7ac8ff6e57c7712833b591. Identical. The file Atlas Gate holds is byte for byte the file the feed serves today. The downloaded comparison copy was deleted after hashing; only the hash is retained.

What this proves and what it does not prove:

- Documented: the audio in hand is the episode as currently published, not a re upload, a trim, or a different cut, as of December 9, 2026. If the episode is ever edited or replaced, its enclosure length or hash will change, and this hash is the baseline to test against.
- Not proven: a hash match today cannot show whether the episode was edited at some point before December 9, 2026 and then left alone. The feed carries no edit history, no revision counter, and no original upload timestamp separate from the pubDate. The pubDate is the publication stamp Anchor serves; whether it reflects a first posting or a later scheduled release cannot be told from the feed.

### 2.4 Feed history and renumbering

Documented, from the feed's own 100 items:

- Title numbers run from 1 to 102, but there are only 100 items. The numbers 33 and 64 do not appear in any title, and no number is duplicated. So the title sequence skips exactly two numbers.
- The itunes:episode field is applied inconsistently across the show's run. Some items carry it (episode 83 in the title carries itunes:episode 83; several early items carry values), most items from episode 50 upward carry none, and some early items carry values that do not match their title numbers at all: the item titled "#48 Christmas and Random thoughts" carries itunes:episode 6, "# 47 Christmas Movies Part 2" carries 4, "# 46" carries 3, "#45" carries 2, and "#44 Eras tour" carries 1. A second, older numbering layer is visible inside those five items, consistent with a season or a batch upload that was numbered separately.
- Assessment, labeled as such: the feed shows hand maintained numbering, applied unevenly, with two skipped title numbers. That pattern is consistent with episodes having been removed at some point, and equally consistent with simple numbering mistakes by the hosts. The feed itself does not say which, carries no deletion record, and no archive of an earlier feed state was obtained in this lane. Label for any claim that specific episodes were deleted: not found. Label for the numbering facts themselves: documented.
- For episode 55 specifically: its number is stable across every source in this investigation (feed title, Spotify, Apple, and the directories in Round 1 all call it 55), and its GUID and enclosure have the form Anchor assigns at publication. Nothing in the feed suggests episode 55 was renumbered.

## Task 3. Wayback Machine

Method: the Wayback CDX API (web.archive.org/cdx/search/cdx) was queried for each target on December 9, 2026, and the raw JSON responses are saved in this folder as the raw-cdx files. Service note, documented: the archive returned intermittent HTTP 503 and "Temporarily Offline" responses during this run; every query below was retried until the API returned a real answer, and no zero result below rests on a failed call. Two targets were also cross checked against the archive's availability API.

Reading rule, stated once and applied to every target: a first capture date shows the page existed by that date. It does not prove a creation date. A page can be years older than its first capture, and a target with no captures is a target the archive never crawled, not a page that never existed.

### 3(a). The giglio-bradylist.com individual page for Andrew James Henton

Target: giglio-bradylist.com/individual/andrew-james-%20henton, the URL form in the tip and in the saved page.

- Documented: CDX exact URL query returned zero captures. A second query across the site's /individual/ path filtered to URLs containing "henton" also returned zero captures. The availability API likewise returned an empty snapshot set for this URL.
- Result: not found in the Wayback Machine. The archive holds no capture of this profile page at all, so the archive can neither corroborate nor date the page.
- What fills the gap: the only dating paper for this page anywhere in the investigation is the page's own Drupal stamps recovered in Task 1.2 (published October 3, 2024, modified October 30, 2024, on the site's own meta tags) and the domain registration in Task 4. Anyone wanting an independent third party capture of this page would have to make one; none exists in the Wayback Machine as of this run.

### 3(b). The Crime Stoppers Lipskis case page

Round 1 Lane A carried the case notice at https://www.cashfortips.us/Newsroom/seeking-information-about-2013-death-of-norma-lipskis. The archive work shows the notice also lives, and is linked from the Cold Cases index, under an Archives path. Both forms were queried.

- The Newsroom URL form: Documented, CDX exact and prefix queries returned zero captures, and the availability API returned an empty snapshot set. Not found at that URL form.
- The Archives URL form, www.cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis: Documented, 27 captures, all status 200. First capture August 21, 2019, 23:19:00 UTC. Most recent capture August 13, 2026, 09:50:19 UTC. Raw index saved as raw-cdx-b3.json.
- Digests: all 27 captures carry different content digests, which usually signals page changes. Text comparison was therefore run on the first and last captures. Documented result: the case text is word for word identical between the August 21, 2019 capture and the August 13, 2026 capture, including the notice's own date line "6 July 2016", the 9:38 p.m. response time, the Willimantic Drive and Willimantic Road variants, and the $5,000 reward text. Every difference between the two captures is site chrome: menu entries and the page's dynamic date header, which simply renders the day the crawler visited. So the digest churn is template churn, and the notice itself has not changed in any capture compared, across seven years.
- The Cold Cases index page, www.cashfortips.us/Archives/Cold-Cases: Documented, 48 captures, first May 27, 2016, 08:32:33 UTC, most recent July 21, 2026, 11:03:15 UTC, with 47 distinct digests (an index page changes as cases are added, so churn is expected). A text search of the May 27, 2016 capture returned no mention of Lipskis, which is consistent with the notice's own July 6, 2016 date line rather than in conflict with it: the earliest index capture predates the notice. The July 21, 2026 index capture carries the case, with its text matching the notice.
- What this proves and what it does not prove. Documented: the notice existed on the site by August 21, 2019 in exactly its current wording, and the wording has been stable since. Not proven: the archive cannot date the notice's first posting. Its own date line says July 6, 2016, the program paper in Round 1 fits that summer, and the first capture is three years later. First capture is a floor, not a birthday, per the reading rule.

### 3(c). Rochester Police Department and Village of Rochester pages

Scope note: queries ran against the village's current official domain, rochester.illinois.gov, the domain the village's own minutes and pages use.

- Village home page, rochester.illinois.gov: Documented, 2 captures only, July 18, 2026, 11:17:08 UTC and July 19, 2026, 02:51:05 UTC, both status 200 and both the identical content digest. The archive's coverage of the current village site begins in July 2026.
- Police department page, rochester.illinois.gov/police: Documented, 1 capture, September 19, 2026, 14:38:08 UTC, status 200, taken in the same crawl as four police page image assets. Raw index saved as raw-cdx-c2.json.
- Result and limit: archive coverage of the current Rochester village site is thin and recent. Not found: any capture of the police page or the home page from 2013 or from any year before 2026 on this domain. That is a statement about the archive's crawl coverage, not about whether the village had web pages in 2013; an earlier village site on a different domain or path would not appear under this query, and no earlier domain was established in Round 1 for this lane to query. A first capture in 2026 proves only that the page existed by 2026, which no one doubted. The archive, on this domain, is useless for 2013 era Rochester paper, and that is stated plainly rather than dressed up.

### 3(d). Sangamon County Sheriff's Office pages or releases about the September 2026 Henton crash

- Method: a domain wide CDX query across sangamonil.gov filtered to URLs containing "henton" or "Henton". Documented: zero captures returned. Not found by this method.
- Limit, stated plainly: the CDX API indexes URLs and capture metadata, not page text. A county release about the crash whose URL does not contain his name would not surface in this query, and no release URL for the crash was established in Round 1 for a direct query. So the correct label is narrow: no archived sangamonil.gov URL names him. Whether the archive holds the October 2, 2026 release text under a generic news URL is not answered by this method and is not claimed either way.
- Blocked route, listed and not forced: a content level answer needs a live session on web.archive.org, pulling the county site's news and Sheriff's Office paths captured in October 2026 and reading them for the release. Steps: query CDX for sangamonil.gov news paths captured between October 1 and October 31, 2026, open each capture, and search the text for the crash release and his name. That is browser work for the parent agent's live session, not work this lane can do through the index API alone.

### 3(e). spearpointtactics.com

- Documented: the root URL has 4 captures, all status 200: November 7, 2018, 03:46:17 UTC; July 22, 2019, 05:30:50 UTC; December 25, 2021, 18:25:51 UTC; and July 13, 2025, 16:40:59 UTC, each with a different digest. A domain wide query returned only three unique URLs in total: the root, robots.txt (captured November 7, 2018), and favicon.ico (captured August 8, 2022). The archive holds no subpage of this domain at all.
- Documented, content of the captures, all four read: every capture is a parked domain page, not a business site. The November 7, 2018 and July 22, 2019 captures are GoDaddy parked page frames. The December 25, 2021 capture is a Google AdSense domain parking page. The July 13, 2025 capture is a script that redirects the visitor to "/lander", a domain sale lander path.
- What this proves and what it does not prove. Documented: at every moment the archive has ever looked at spearpointtactics.com, from the day after its registration (Task 4) through July 2025, it was a parked domain carrying no Spearpoint content. The operating business site Round 1 read is spearpoint.us, a different domain. Not proven: the archive looks rarely (four looks in seven years), so the captures cannot prove the domain was parked on every day in between, and they say nothing about the business itself, its LLC, or its other web presence. They do close one small question: spearpointtactics.com has never been the business's site in any capture that exists.

### 3(f). The ILETSB officer lookup pages

Two surfaces were queried: the Board's lookup information page and the lookup portal itself.

- ptb.illinois.gov/resources/officer-lookup: Documented, 132 captures. First capture May 22, 2022, 00:29:29 UTC. Most recent capture December 8, 2026, 03:23:23 UTC. Twenty three distinct content digests across the run, which is the expected pattern for a standing information page that is edited from time to time. Raw index saved as raw-cdx-f.json.
- The portal, beta.ptb.illinois.gov under /ptbid-lookup/: Documented, 551 captures across 64 distinct URLs, most of them the application's own scripts, styles, and bundles. The captures that matter: the current portal form URL, beta.ptb.illinois.gov/ptbid-lookup/home/publicportal, has 37 captures, first September 24, 2023, 16:26:24 UTC, most recent December 7, 2026, 15:29:20 UTC. An older form path, /ptbid-lookup/ptbidfind/publicportal, has 5 captures running from January 9, 2022 to February 24, 2023, which dates the portal's earlier layout.
- Officer detail pages: the portal's detail URLs take the form /PTBID-Lookup/home/details?ptbId=(number), and the archive holds captures of 30 distinct officers' detail pages, crawled incidentally. Documented: Henton's PTB ID, 65111879 (from the Round 1 live browser pass), is not among them. Not found: any archived capture of his detail page. The archive therefore cannot independently reproduce his lookup result; the investigation's paper for it remains the December 9, 2026 live pass PDFs in Task 1.3.
- What this proves and what it does not prove. Documented: the lookup system has been publicly reachable since at least January 2022 in its earlier layout and since May 2022 on the Board's site, and the portal form was captured as recently as December 7, 2026. Not proven: captures of a search form prove the form existed; they do not prove what any search returned on any date, because the results are generated per query and, his own detail page aside, were not archived. A first capture date here dates the tool, not any officer's record in it.

## Task 4. Domain paper

Method: RDAP queries (rdap.org, resolving to each registrar's RDAP server) run December 9, 2026 for both domains. The RDAP responses returned a registrar entity only. Neither response contained a registrant entity at all: no registrant name, no registrant organization, and no redacted field marker. Where the record is silent, this lane writes not found rather than guessing.

### 4.1 giglio-bradylist.com

- Documented: registration event December 26, 2020, 23:24:17 UTC. Registrar: Cloudflare, Inc. (IANA registrar ID 1910). Status: client transfer prohibited. Expiration December 26, 2027. Last changed November 26, 2026, 04:05:50 UTC. Nameservers: amit.ns.cloudflare.com and ingrid.ns.cloudflare.com.
- Not found: registrant name and registrant organization. The RDAP record carries no registrant entity, public or redacted in place. The only organization the investigation can tie to the site from public paper is the one the site names on itself: the saved page's generator and author meta tags (Task 1.2) credit "Level Playing Field Solutions" and "The Brady List by Level Playing Field Solutions". Label for that attribution: documented as the site's self description, which is what it is; it is not a registry record and this lane does not upgrade it into one.
- Context the dates give, stated carefully: the domain was registered on December 26, 2020, so no page on it can be older than that date. The Henton profile's own publish stamp of October 3, 2024 (Task 1.2) sits comfortably inside the domain's life. Nothing in the domain paper dates the profile itself, and the registration date proves nothing about any individual page.

### 4.2 spearpointtactics.com

- Documented: registration event November 6, 2018, 23:32:09 UTC. Registrar: GoDaddy.com, LLC (IANA registrar ID 146). Statuses: client delete prohibited, client renew prohibited, client transfer prohibited, client update prohibited (the standard GoDaddy lock set). Expiration November 6, 2027. Last changed November 7, 2026, 10:41:21 UTC. Nameservers: ns75.domaincontrol.com and ns76.domaincontrol.com, which are GoDaddy nameservers, consistent with the parked pages the archive captured in Task 3(e).
- Not found: registrant name and registrant organization. The RDAP record carries no registrant entity. In particular, nothing in the public registry paper ties this domain's registration to Spearpoint Tactics, LLC or to any named person, and this lane does not assert any such tie. The domain shares the business's name; a shared name is not a registration record.
- Note on the related domain: the business site Round 1 read is spearpoint.us. An RDAP query for spearpoint.us through rdap.org returned HTTP 404, meaning the .us registry record was not retrievable through that route in this run. Label: not found by this method. The LLC's own paper (file number, status, organization date, registered agent) was already obtained in Round 1 from the Secretary of State and is not redone here.

## What this changes and what it does not

What this changes:

1. The giglio profile page now has dates. Lane C read the page and found no date on it; the date was in the page's head, not its body. On the site's own stamps the profile was published October 3, 2024 and last modified October 30, 2024. That is the first and only dating paper for the page, and it comes from the site itself, graded accordingly. It changes nothing about what the page says, which remains that no disclosed Brady material exists for him.
2. The podcast file is now anchored. The bare audio file carried no date and no title, but the feed supplies a GUID (5557fc3a-82da-40a1-bf40-eb1293a59a26), a publication instant (February 2, 2025, 21:44:11 GMT), and an enclosure that is byte identical to the file in hand, proven by SHA-256. Any future claim that the episode was edited, trimmed, or re uploaded can now be tested against a recorded hash.
3. The Crime Stoppers notice is textually stable across seven years of captures (August 2019 to August 2026), and it lives in the archive under an Archives path, not the Newsroom path Round 1 cited. The live citation and the archived citation are two URL forms for the same notice; only the Archives form has captures.
4. spearpointtactics.com is a parked domain in every capture that exists, from November 2018 to July 2025. It is not, and in the archive has never been, the business's website. The business site is spearpoint.us.
5. The browser pass PDFs corroborate themselves. Their internal Chromium stamps place the ILETSB, clerk, and Secretary of State prints between 7:56 p.m. and 8:01:47 p.m. CST on December 9, 2026, in working order, matching Addendum 2's account.

What this does not change:

1. Nothing here touches the case. No metadata item places any person on duty, at 6 Willimantic Drive, or on the Lipskis case, and no archive capture adds a fact about the death. The duty roster and incident report identified in Round 1 remain the decisive records on presence.
2. The Brady question is exactly where Lane C left it. The profile page's publish and modification stamps date a web page on a private aggregator. They are not a listing, a disclosure, or a prosecutor's act, and the only record that can settle the claim remains a dated answer from the Sangamon County State's Attorney's Office.
3. The Wayback Machine cannot date most of the pages that matter. The giglio profile has no captures at all, Rochester's current site has none before 2026, and Henton's ILETSB detail page was never captured. Where the archive is silent, this lane has said not found and stopped.
4. Registrant identity for both domains is not public in the registry paper. Both RDAP records omit the registrant entirely. Any claim about who registered either domain would be a guess, and none is made.

## Sources that could not be obtained

- exiftool: not installed on this machine. ffprobe, pdfinfo, and manual atom and header parsing were used instead and enumerated the same fields. Nothing was left unexamined for want of the tool.
- Wayback captures of the giglio-bradylist.com Henton profile: none exist (zero captures, confirmed by CDX and by the availability API). Not obtainable because the archive never crawled the page.
- Wayback captures of the Crime Stoppers notice under its Newsroom URL: none exist. The notice was obtained from the archive under its Archives URL instead.
- Any archived ILETSB detail page for PTB ID 65111879: none exists among the 30 officer detail pages the archive holds.
- A content level answer for Task 3(d), whether the archive holds the Sheriff's Office October 2026 crash release under a generic county news URL: not obtainable through the CDX index, which does not search page text. Listed above as a blocked route with exact live session steps.
- Registrant names and organizations for giglio-bradylist.com and spearpointtactics.com: not in the RDAP records. Labeled not found, not guessed.
- The spearpoint.us registry record through rdap.org: HTTP 404 on that route. Not obtained by this method.
- Wayback service stability: the archive returned repeated HTTP 503 and offline responses during the run. All assigned queries were retried to a real answer; no finding above rests on a failed call.
