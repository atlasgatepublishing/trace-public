# Lane BU: The Wayback Full Depth

Investigation: homicide of Norma J. Lipskis, Rochester, Illinois, July 25, 2013.
Lane run: December 9 to 10, 2026 (CST). Method: Wayback Machine CDX API full domain sweeps (collapse=urlkey unless noted), plus downloads of key captures. Evidence folder: `evidence/` beside this file. Written files are the index; the captures are the proof.

Labels used: documented (in a saved capture or CDX output), reported (a source states it), alleged in a source, not found (searched, with the search stated), analysis, inference.

## Headline findings

1. Documented: The Wayback Machine DOES hold the 2013 era Village of Rochester website and the Rochester Police Department's own website. The master report's thin picture of the archive rested on the current village domain (rochester.illinois.gov), which has no capture before July 18, 2026. The 2013 era domains are rochesteril.org (village) and rochesterilpolice.com (police), and both are archived in depth, including 2013 crawl days.
2. Documented: The Rochester Police Department's own July 2013 "Police Beat" post, archived September 6, 2015, carries an entry for 6 Willimantic on 07/25/13. It is the single most case specific document this lane found. It also conflicts with the master report and with the Crime Stoppers notice on three points, flagged in Section 3 below.
3. Documented: The department's own archived roster and biography pages corroborate, from the department's own paper, that Andrew Henton served with the Rochester Police Department from May 2013. Nothing in any capture places any named officer on duty on July 25, 2013, at the scene, or on the case. This lane makes no such claim.

## 1. Domain sweep results (all documented from saved CDX files)

| Domain | Unique URLs (collapsed) | Capture span | URLs with 2013 capture dates | CDX evidence file |
|---|---|---|---|---|
| rochesteril.org | 2,217 | Apr 17, 2001 to Oct 13, 2025 | 94 | cdx-rochesteril.org.txt |
| rochesterilpolice.com | 1,138 | Oct 6, 2008 to Dec 30, 2025 | 97 | cdx-rochesterilpolice.com.txt |
| cashfortips.us | 5,920 | Oct 2, 2002 to Nov 12, 2026 | 73 | cdx-cashfortips.us.txt |
| sangamoncounty-sheriff.com | 332 | May 21, 2012 to Aug 24, 2026 | 46 | cdx-sangamoncounty-sheriff.com.txt |
| sheriff.co.sangamon.il.us | 228 | Apr 19, 2001 to Jul 12, 2024 | 27 | cdx-sheriff.co.sangamon.il.us.txt |
| giglio-bradylist.com | 112,408 lines (full sweep) | Jan 27, 2021 to Dec 8, 2026 | 0 | cdx-giglio-bradylist.com.txt |
| rochester.illinois.gov | 54 | Jul 18, 2026 to Sep 19, 2026 | 0 | cdx-rochester.illinois.gov.txt |
| spearpoint.us | 3 unique URLs collapsed; 14 root captures uncollapsed | root captures Aug 17, 2013 to Mar 23, 2025 | 2 root captures in 2013 | cdx-spearpoint.us.txt, cdx-cited-urls-retry.txt |
| spearpointtactics.com | 3 collapsed lines | first root capture Nov 7, 2018 | 0 | cdx-spearpointtactics.com.txt |
| therochesterstation.com | 3 | Jul 14, 2024 to Mar 28, 2025 | 0 | cdx-therochesterstation.com.txt |

Method note (documented): The Wayback Machine returned intermittent "Temporarily Offline" pages during this lane. Every query below was retried until a real CDX answer returned. No negative in this report rests on a failed call, except the one item expressly noted as failed in Section 7.

## 2. rochesteril.org: the 2013 Village of Rochester site

Documented: rochesteril.org is the village's 2013 era site (DotNetNuke platform). The 2013 captures concentrate on two crawl days, March 25, 2013 and November 27, 2013. Domain wide there are 809 unique PDF URLs and 494 agenda, minutes, or meeting URLs. Zero URLs on the domain contain the word "newsletter" (scoped negative: no village newsletter path exists on this domain in the archive).

Documented 2013 captures downloaded as evidence:
- Board Minutes index page, captured November 27, 2013 (`capture-rochesteril-board-minutes-20131127.html`). The page lists the 2013 monthly minutes PDFs by month, including July (194.56 KB) and a July Special Board Meeting (60.47 KB), plus January through October 2013.
- Meetings calendar page, captured March 25, 2013 (`capture-rochesteril-meetings-20130325.html`).
- News page, captured March 25, 2013 (`capture-rochesteril-news-20130325.html`). Its March 7, 2013 items are an electric aggregation hearing notice, the sale of a 2002 Ford Crown Victoria squad car, and an animal control ordinance. No case content.
- Police Squad Car For Sale page, captured March 25, 2013 (`capture-rochesteril-police-squad-car-for-sale-20130325.html`).
- June 2013 agenda PDFs, including the Arboretum Committee agenda of June 25, 2013 (`capture-rochesteril-agenda-arboretum-20130625.pdf`, a real 125,959 byte PDF), a Planning Commission agenda of June 24, 2013, and public hearing notices of June 25, 2013.

Documented negative, precisely scoped: The July 2013 board minutes PDF itself has no Wayback capture under any identifiable URL. The 2013 minutes were served through DotNetNuke LinkClick fileticket URLs, which are opaque. The fileticket PDFs captured on February 21, 2013 (tabs 69 and 73) predate July 2013 and cannot be the July minutes; one sampled tab 69 fileticket PDF proved to be the village's 2009 Annual Drinking Water Quality Report (saved as `capture-rochesteril-linkclick-tab69-water-quality-report-2009-20130221.pdf`). The November 27, 2013 crawl captured the minutes index page but not the July PDF behind it. The July 2013 minutes remain a village records route, not an archive route.

Documented: No `/police` page URL exists on rochesteril.org in the 2013 captures. The village site's navigation lists Police under Departments, and a 2011 LinkClick capture on the domain redirects out to rochesterilpolice.com. The police department's web presence in 2013 was its own domain, next section.

## 3. rochesterilpolice.com: the Rochester Police Department's own site, and the July 2013 Police Beat

Documented: rochesterilpolice.com published monthly "Police Beat" posts. All eight 2013 Police Beat posts were downloaded from their September 6, 2015 captures (files `capture-rpd-*-2013-police-beat-20150906.html`): January, February and March, June, July, August, September, October and November, December 2013.

### The July 2013 entry (documented, verbatim substance)

The July 2013 Police Beat contains this entry, saved in full in `capture-rpd-july-2013-police-beat-20150906.html` and extracted in `extract-july2013-beat-willimantic-entry.txt`:

Officers were sent to 6 Willimantic on 07/25/13 at about 9:30 p.m. Dispatch reported that a female subject was down and not breathing. Officers and EMS personnel arrived on scene and declared that the subject had died. The coroner's office was called and personnel surveyed the scene. At that time it appeared to all on scene that the death was not a result of foul play. However, an autopsy conducted at a later date revealed that death was a result of a homicide. A multi agency investigation has been launched and is ongoing. The Sangamon County Sheriff's Department is the lead agency conducting the investigation.

The victim is not named in the entry. The address, 6 Willimantic, matches the documented case address.

### Three conflicts with the existing record, flagged for the parent and for Terry

1. Lead agency. The master report states that no source uses the words "lead agency." The RPD's own July 2013 Police Beat expressly states: "The Sangamon County Sheriff's Department is the lead agency conducting the investigation." Documented conflict; the master report should be corrected.
2. Place of death. The Crime Stoppers notice states Lipskis was found unconscious and later passed away at a local hospital. The RPD beat states officers and EMS arrived and declared that the subject had died at the scene. Documented conflict between two official sources.
3. Time. RPD beat: about 9:30 p.m. Crime Stoppers notice: 9:38 p.m. WCIA (reported in the master report): about 9:40 p.m. Minor conflict, worth one line in any published account.

Documented negatives within the beats: The other seven 2013 Police Beat posts were keyword searched; none mentions Lipskis, Willimantic, or a homicide. The September 2013 beat is a monthly call statistics table that includes a line "Death Natural Causes 1"; the table does not tie that line to any date, address, or person, and this lane draws no inference from it.

Documented negative, URL form: The dated path form of the "RPD Welcomes Officer Henton" post (`/2013/05/18/rpd-welcomes-officer-henton/`) has a single October 22, 2013 capture with status 302, which resolves to a Page Not Found page (saved as `capture-rpd-welcomes-henton-redirect-20131022.html`). The post's content was not obtained from that URL form. Not found, scoped to that URL form.

### Roster and biography pages (documented)

- Duty Roster page, captured July 25, 2014 (`capture-rpd-duty-roster-20140725.html`): a historical roster the page states was built from village board minutes and department records. It lists "Officer Andrew Henton 2013 -" (open ended), "Officer Kaleb Johnson 2013 -", "Officer Tim Sommer 2008 - 2014", and Chief William Marass from 1997. An earlier form was captured January 30, 2012 (`capture-rpd-duty-roster-20120130.html`).
- Who We Are page, captured July 25, 2014 (`capture-rpd-who-we-are-20140725.html`): states "Officer Andrew Henton has served with the Rochester Police Department since May of 2013," describes him as a Southern Illinois University Edwardsville criminal justice graduate of May 2013 who completed the Illinois State Police Academy 480 hour program; states Kaleb Johnson had served since March of 2013; states the department then had eight full time sworn officers and one part time officer.
- Part Time Officers page, captured September 5, 2015 (`capture-rpd-part-time-officers-20150905.html`): generic text, no names.
- Department home page, captured October 22, 2013 (`capture-rpd-home-20131022.html`).

Analysis: These pages corroborate the ILETSB employment record (part time May 7 to July 13, 2013; full time July 14 to October 9, 2013) from the department's own paper. They do not show a duty schedule, an assignment, or any connection to the July 25, 2013 call. No capture in this lane places any officer on duty that night.

## 4. Sangamon County Sheriff's Office 2013 era sites

Documented: sangamoncounty-sheriff.com was live in 2013 under Sheriff Neil Williamson. Forty six unique URLs carry 2013 capture dates, including an October 30, 2013 crawl of the main sections (Home, Divisions, Careers, Contact, FAQ, Freedom of Information, Forms). The older domain sheriff.co.sangamon.il.us carries 27 unique URLs dated 2013, including the Operations Division page captured January 5, 2013 and Freedom of Information form and Forms PDFs dated January 7, 2013.

Documented content level negative: Three 2013 era captures were downloaded and their full text keyword searched (`capture-sheriff-home-20131030.html`, `capture-sheriff-divisions-20131030.html`, `capture-sheriff-old-operations-20130105.html`). None contains the words Lipskis, Willimantic, homicide, or Rochester. No URL on either sheriff domain names Lipskis (the CDX index covers URLs, not page text; the content check above covers the three downloaded pages only). Scoped accordingly: not found on the 2013 sheriff sites as archived and sampled.

Documented: The current county site's sheriff cold cases page (sangamonil.gov/departments/s-z/sheriff/cold-cases) has 26 captures, April 7, 2023 to August 11, 2026, all status 200 except one 302 (CDX saved as `cdx-sangamonil-cold-cases.txt`). No capture predates 2023, so the archive cannot show when the Lipskis case first appeared on that page. Digests differ across captures; the page content changed over time, but this lane did not diff the page text capture by capture.

## 5. Crime Stoppers site, cashfortips.us

Documented: 5,920 unique URLs, October 2, 2002 to November 12, 2026; 73 unique URLs dated 2013. The 2013 era form of the site was a DotNetNuke archive with article IDs. No Lipskis URL exists in the 2013 set, which is consistent with the notice's own date line of July 6, 2016 (documented in the master report, Addendum 3). Lane H (round 2) already documented the notice's Archives URL form: first capture August 21, 2019, 27 captures, text stable; two duplicate notice variants first captured June 30, 2022; the Newsroom URL form has zero captures; the Cold Cases index has 48 captures from May 27, 2016. This lane's full sweep confirms those results and adds the 2013 era negative.

## 6. Spearpoint domains

Documented: spearpoint.us root has 14 captures uncollapsed: August 17, 2013 (two captures, different digests), May 18, 2014, December 18, 2014, December 25, 2021 (two, same digest), May 15, 2024 (two), and March 10 and 23, 2025. Domain wide, only 3 unique URLs exist in the archive (root, favicon, robots).

Documented: The August 17, 2013 and May 18, 2014 root captures were downloaded (`capture-spearpoint.us-root-20130817.html`, `capture-spearpoint.us-root-20140518.html`). Both are GoDaddy parked domain pages (a park redirect script in 2013, a parked page iframe in 2014), with no business content at all.

Analysis, with a caution: Per the Secretary of State record in the master report, Spearpoint Tactics LLC was not organized until April 5, 2024. The 2013 and 2014 spearpoint.us captures are a parked domain and cannot be treated as the same business. The archive holds no 2013 era Spearpoint Tactics web presence, because on this evidence there was none to hold.

Documented: spearpointtactics.com has 4 root captures (November 7, 2018; July 22, 2019; December 25, 2021; July 13, 2025), all parked domain pages, never business content (per Lane H, confirmed by this lane's sweep).

## 7. Every URL cited in the investigation's files: CDX results

The investigation's markdown files were grepped for http links; each cited URL was run through the CDX API until a real answer returned. Results saved in `cdx-cited-urls-retry.txt` and `cdx-sangamonil-cold-cases.txt`. The first batch file, `cdx-cited-urls.txt`, was partly polluted by "Temporarily Offline" pages and was superseded by the retry file; only the sj-r.com zero result and the spearpoint.us root listing from the first batch are relied on, and the sj-r.com result was re-verified in the retry.

- sj-r.com, August 4, 2014 article (`sj-r.com/story/news/crime/2014/08/04/police-pursuing-leads-in-rochester/36740671007/`): zero captures. Documented negative, verified twice.
- WCIA amp URL (`digital-stage.wcia.com/news/cold-case-of-murder-reopened/amp/`): zero captures. Documented negative.
- Spotify episode 55 URL (`open.spotify.com/episode/43W7DDSi29Se8EDlgLbpTc`): zero captures. Documented negative.
- giglio-bradylist.com Henton profile URL (`giglio-bradylist.com/individual/andrew-james-henton`): zero captures, and the full domain sweep of 112,408 CDX lines contains zero URLs containing "henton." Documented negative, two ways.
- sangamonil.gov cold cases URL: 26 captures, 2023 to 2026 (Section 4).
- cashfortips.us Lipskis notice, Archives form: first capture August 21, 2019 (Lane H). Newsroom form: zero captures (Lane H).
- spearpoint.us root: 14 captures (Section 6).
- rochester.illinois.gov/police and its `/files/manual/2262/` minutes PDFs: the domain's first capture is July 18, 2026; all 54 unique URLs are 2026 captures. No 2013 value.
- Legacy obituary URLs (IDs 18358312 for Norma Lipskis, 32494777 for Eugene Lipskis): not separately re-verified in this lane before the archive's offline windows closed the run; Lane H's metadata work stands. Flagged as the one open item, not as a negative.
- therochesterstation.com: 3 unique URLs, first capture July 14, 2024. No 2013 content. Documented negative for the case era.

## 8. What the Wayback actually holds from 2013, in one paragraph

Analysis: For this case, the archive's 2013 holdings are the village site (94 URLs dated 2013, including the board minutes index that lists the July 2013 minutes), the police department's own site (97 URLs dated 2013, including all eight monthly Police Beat posts and, in the July post, the department's own contemporaneous account of the July 25, 2013 call at 6 Willimantic), and the sheriff's two domains (46 and 27 URLs dated 2013, organizational content only, nothing case specific in the pages sampled). The archive holds nothing case specific from Crime Stoppers before 2016, nothing from the current village or county domains before 2023 and 2026 respectively, and nothing at all for the sj-r.com 2014 article, the WCIA amp page, the Spotify episode, or any Giglio Brady List page naming Henton.
