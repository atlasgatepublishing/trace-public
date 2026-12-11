# DOWNLOAD LOG, RECAPTURE PASS (DOWNLOADS ONLY)

Henton Lipskis investigation, Atlas Gate Publishing
Pass run December 9, 2026 (CST), from the capture register at capture-audit/capture-register.md.
Scope: only register items whose route is a direct download, in the register's weight order. Live browser capture items and walled items were not worked. Every file below was opened and checked against what it claims to be; sizes and SHA-256 hashes recorded. A file counts only when it is the document itself; error pages and text prints were never kept as evidence (two error artifacts are retained, clearly named as error pages, solely to document the failures).

## Item 1. RDAP response, giglio-bradylist.com (Survivor 4, missing half)

Register: Tier 1 item 3; Group 6 row 10.
URL: https://rdap.verisign.com/com/v1/domain/giglio-bradylist.com
File saved: rdap-giglio-bradylist.com.json
Size: 2,804 bytes. SHA-256: cecb13c48e3af524d575c94f42b5f91f545dbbb07544f0a4cb0cd7f6dd67415e
Verified: YES. Raw Verisign RDAP JSON for GIGLIO-BRADYLIST.COM. Events: registration 2020-12-26T23:24:17Z (the December 26, 2020 registration date Survivor 4 rests on), expiration 2027-12-26, last changed 2026-11-26. Registrar entity handle 1910 (Cloudflare); nameservers AMIT.NS.CLOUDFLARE.COM and INGRID.NS.CLOUDFLARE.COM. Survivor 4's missing half is now held as the raw data file itself.

## Item 2. Lane CE evidence downloads (Round 11, Group 7 rows)

### E03, DOJ Interim Policy on Forensic Genetic Genealogical DNA Analysis and Searching (Group 7 row 4)
URL: https://www.justice.gov/d9/pages/attachments/2019/09/24/finaldojinterimpolicyonfgg.pdf
File saved: E03-doj-interim-policy-fgg.pdf
Size: 301,392 bytes. SHA-256: c4e8bf6b575570a30297b908640619b06a183c8a478845a770ab27a4d2c5b7ca
Verified: YES. PDF, 8 pages; title metadata and first page read "United States Department of Justice, Interim Policy, Forensic Genetic Genealogical DNA Analysis and Searching."

### E05, ISP Directive SRV-005 (Group 7 row 6)
URL: https://isp.illinois.gov/StaticFiles/docs/DepartmentDirectives/SRV-005.pdf
File saved: E05-isp-directive-srv-005.pdf
Size: 164,220 bytes. SHA-256: b7c9078fcf0a5f4f601acf2334ce105faa46a4679851b042494f71fc92b642c4
Verified: YES. PDF, 8 pages; first page reads "Illinois State Police Directive SRV-005, Forensic Science Services," PDF created January 2, 2026, the revision Lane CE cited (rescinds SRV-005, 2025-005, revised 01-27-2025). Text confirms the load bearing line: "Familial DNA searching of the State DNA Index Systems (SDIS)."

### E06, BJA Fact Sheet, Prosecuting Cold Cases Using DNA, NCJ 308786 (Group 7 row 8)
URL: https://bja.ojp.gov/doc/archive_fs-prosecuting-cold-cases-using-dna_4-2024.pdf
File saved: E06-bja-prosecuting-cold-cases-using-dna-ncj308786.pdf
Size: 150,398 bytes. SHA-256: 316e6ecb9874543ae9b53043aa01fa6e383221c1f7bb54b13e1c2357ba7c723d
Verified: YES. PDF, 1 page; "Bureau of Justice Assistance, Fact Sheet, Prosecuting Cold Cases Using DNA," and the document carries NCJ 308786 in its text.

### E07, Kane County State's Attorney Halle release (Group 7 row 9)
URL: https://sao.kanecountyil.gov/News%20Releases/2024/October/10-23-2024%20-%20North%20Aurora%20Police%20Solve%2045-Year-Old%20Murder%20Case%20of%20Kathy%20Halle.pdf
File saved: E07-kane-county-halle-release-2024-10-23.pdf
Size: 354,436 bytes. SHA-256: 49113f513072ea81a43e8551b04a538bc81a627ee47ad52cbd2b9686029ab12a
Verified: YES. PDF, 2 pages; first page: "North Aurora Police Department, Kane County State's Attorney Jamie L. Mosser, For Immediate Release, October 23, 2024, North Aurora Police Solve 45-Year-Old Murder Case of Kathy Halle."

### E04, Illinois Forensic Science Commission minutes, December 1, 2023 (Group 7 row 5)
URL: https://isp.illinois.gov/Forensics/GetCalendarEntryDocument/83
File saved: E04-illinois-fsc-minutes-2023-12-01.pdf
Size: 115,005 bytes. SHA-256: 529d63035187d90e143685378fbfeb6f72ea68427f6ceb3e9e3bc294daf06160
Verified: YES. PDF, 3 pages; first page: "Illinois Forensic Science Commission, Public Policy Subcommittee, Meeting Minutes, December 1, 2023, 11:45 a.m. meeting."

### E01, 725 ILCS 5/116-4 official text (Group 7 row 1)
URL: https://ilga.gov/ftp/ILCS/Ch%200725/Act%200005/072500050K116-4.html
File saved: NONE.
Verified: NO. FAILED, two attempts. Exact error: curl exit 52, "Empty reply from server," HTTP 000 on both attempts; a diagnostic request to ilga.gov itself returned the same empty reply. The ilga.gov host is unreachable from this environment, the same failure Lane CE recorded (ilga.gov returned 000). The item stays text only (Lane CE's E01 capture record) until a route that can reach ilga.gov works it; the live browser capture route named in the register's Tier 1 item 12 for the same text remains open.

### E08, DuPage County Maurer release (Group 7 row 11)
URL: none (no direct download exists).
File saved: NONE.
Verified: NO, and FLAGGED. The register routes this item to a live browser full page capture, not a download: the January 13, 2020 DuPage County State's Attorney announcement survives as a web page republication (Bugle Newspapers, January 23, 2020, the URL in Lane CE's E08). No official PDF of the release was located by search. Nothing was saved, because a text print of the page would not count under the standard. This item belongs to the live browser capture pass.

### E12, Preer case sources (Group 7 row 15)
URL: none (no direct download exists).
File saved: NONE.
Verified: NO, and FLAGGED. Same posture as E08: the register routes this item to a live browser full page capture of the Montgomery County Police release as republished by Forensic Magazine (URL in Lane CE's E12). No official PDF of the June 18, 2024 release was located by search. Nothing was saved. This item belongs to the live browser capture pass.

### E02, E09, E10, E11 (not download routes)
The register routes E02 (FBI CODIS pages), E09 (FBI Rapid DNA), E10 (NIJ STRmix), and E11 (NIJ awards listing) to live browser captures, and E13 is a lane search log, not capturable. None were worked in this pass, by the pass's scope.

## Item 3. Carlock Filing 478 (Tier 1 item 14; Group 6 row 63)

Register route: https://docs.justia.com/cases/federal/district-courts/illinois/ilcdce/3:2008cv03075/43631/478
Justia result: FAILED on that route. Attempt 1 returned HTTP 403 (error page, not kept); the Justia file variant /478/478-0.pdf returned HTTP 000.
File saved instead, from the CourtListener RECAP archive copy of the same filing: carlock-filing-478-recap.pdf
URL: https://dn710607.ca.archive.org/0/items/gov.uscourts.ilcd.43631/gov.uscourts.ilcd.43631.478.0.pdf
Size: 52,476 bytes. SHA-256: 0005a23bb9463e031d57b02c2e7f325020822ad0e741b155d789ad9f8fc95535
Verified: YES. PDF, 10 pages; header reads "3:08-cv-03075-SEM-DGB # 478," e-filed Thursday, 06 September, 2012, Clerk, U.S. District Court, ILCD; the opinion takes up the Refiled Motion for Sanctions. This is Filing 478 itself, held from the RECAP archive after the register's Justia route failed.

## Item 4. FY2014 Village of Rochester audit PDF (Tier 2 item 17; Group 2 row 15)

File saved: NONE.
Verified: NO. FAILED for this pass, with the exact state of the route: no direct download URL for this audit is named in the register or in any lane file. The only source any lane used is the audit mirror at acfr.wsubap.com, whose exact file URL was never recorded; the December 9, 2026 capture pass fetch of that mirror failed (curl 000, redirect to port 9001, no content), and a fresh web search in this pass located no other public copy of the FY2014 Rochester audit PDF. The register's remaining routes are the Illinois Comptroller Warehouse (a portal session, outside a downloads pass) and a Village Clerk copy. The figures Lane W relies on remain evidenced by Lane I's full read of the audit, recorded in round-2-deep-dig/lane-i-rochester-2013/lane-i-rochester-2013.md, Sections 2 and 4.2.

## Item 5. Macomb PD 2021 Annual Report PDF (Tier 2 item 18; Group 4 row 135, Group 2 row 249)

URL (register): https://witnessslips.ilga.gov/Documents/Reports/ReportsSubmitted/5790RSGAEmail12582RSGAAttachAnnual-Report-2021.pdf
File saved: NONE.
Verified: NO. FAILED, two attempts. Exact error: curl exit 52, "Empty reply from server," HTTP 000, the same ilga.gov unreachability recorded at E01 above. Search confirms the witnessslips URL is the genuine 2021 report (its indexed text opens "Macomb Police Department, Pride in Policing, 2021 Annual Report" and carries the department roster), and no copy on cityofmacomb.com was located (that host carries the 2015 and 2016 reports only). The item stays text only until a route that can reach ilga.gov works it.

## Item 6. AT&T Illinois anchors, Lane BB (Tier 2 item 19; Group 4 rows 85 to 87)

### Part 4, Section 2 (Group 4 row 85)
Register URL: https://cpr-stage-tmp.att.com/pdf/il/0004-0002.pdf : FAILED, HTTP 000 on two attempts.
File saved from the production host instead: att-illinois-guidebook-part4-section2.pdf
URL: https://cpr.att.com/pdf/il/0004-0002.pdf
Size: 176,853 bytes. SHA-256: f43194cdca184395c01770eabee8e9eb9a1da8935f03205aea1e520761b4081d
Verified: YES as the document, with a revision caveat stated plainly. PDF, 42 pages; first page: "AT&T Illinois Guidebook, Part 4, Exchange Access Services, Section 2, Exchange Lines and Usage," and the Rochester exchange listing is present in the text. CAVEAT: the live file is the current revision (sheets effective November 24, 2025), not the May 1, 2014 sheets (ATT TN IL-14-0021) Lane BB read. The carrier finding (Rochester as an AT&T Illinois exchange) is supported by the document held; the 2014 sheet level detail is not what this file shows.

### Part 9, Section 4 (Group 4 row 86)
URL (Lane BB evidence item 08): https://cpr.att.com/pdf/il/0009-0004.pdf
File saved: att-illinois-guidebook-part9-section4.pdf
Size: 36,600 bytes. SHA-256: 8dba9b326cf44b19b156e871be9c4335c6a7eca81c587931e345f1423d0fe722
Verified: YES. PDF, 9 pages; first page: "AT&T Illinois Guidebook, Part 9, Message Toll Services, Section 4, Rate Centers, Rate Center / Market Service Area Determination," and ROCHESTER appears in the rate center listing.

### ICC docket P-2008-0570, Attachment B (Group 4 row 87)
URL (Lane BB evidence item 08): https://icc.illinois.gov/docket/P2008-0570/documents/129605/files/231577.pdf
File saved: NONE.
Verified: NO. FAILED, two attempts. Exact result: both attempts returned HTTP 200 with a 2,413 byte HTML anti-bot interstitial page titled "Please, no robots or crawlers beyond this point" (Illinois Commerce Commission), not the filing. The interstitial was not kept as evidence. The Attachment B filing itself remains text only (Lane BB's search captures) until a live browser session works the ICC docket.

## Item 7. Wayback CDX re-pull and the remaining Crime Stoppers notice captures (Tier 1 item 6; Group 2 rows 5 and 236)

### CDX re-pull
URL: https://web.archive.org/cdx/search/cdx?url=cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis&output=json&fl=timestamp,original,statuscode,digest
Result: FAILED, two attempts, HTTP 503 both times. The error page is retained, named as an error artifact only: wayback-cdx-crimestoppers-notice-HTTP503-errorpage.html (11,832 bytes, "Internet Archive: Temporarily Offline"; SHA-256 e084d527921708642a79724e9f0210da659bbc0905c6ce9a3a1f416e4628091c). This repeats the Round 3 pass's HTTP 503.
The index itself is already held as a saved document (Lane H, raw-cdx-b3.json, the full 27 capture index), and a copy is filed in this folder: wayback-cdx-crimestoppers-notice-held-copy-raw-cdx-b3.json (4,467 bytes; SHA-256 35197e8f0f2e7126d2d2d63ea2a7e42f29ca8375f812fb92b3be3eba30f25730). The capture downloads below were worked from that held index.

### The 23 captures not already held
Lane T already held 4 of the 27 (20190821231900, 20211019130725, 20241005182430, 20260813095019, the last three under rounded file names in Lane T). The remaining 23 were downloaded in raw (id_) form from https://web.archive.org/web/(timestamp)id_/(original URL). Result: 21 of 23 downloaded and verified; 2 failed. Every verified file was checked to contain the notice itself (the Norma Lipskis text and the 9:38 p.m. response time are present in each).

| Capture timestamp | File | Size | SHA-256 | Verified |
|---|---|---|---|---|
| 20191211093318 | wayback-crimestoppers-notice-20191211093318.html | 71,909 | 69b29fd3c62830ec72631fafab011e58ff334d58a98fe8811183fe00e2f10f99 | YES |
| 20210417152219 | wayback-crimestoppers-notice-20210417152219.html | 71,909 | d9ab6311d83981dc7bcc8a257df85ca60a9f769b69d8b54976106887629868cf | YES |
| 20220630020500 | NONE | n/a | n/a | NO, FAILED: HTTP 429 (Wayback rate limit) on both attempts; the 1,867 byte rate limit page was deleted, not kept |
| 20221129085715 | wayback-crimestoppers-notice-20221129085715.html | 70,597 | aa4fdde91f1931dc20c2c651459f52087e0ce8d881fd4ef0f268b79d4181d9b9 | YES |
| 20230202173309 | wayback-crimestoppers-notice-20230202173309.html | 70,610 | ae3c394c9b2e9364e78522589581484ee46f7e90fab65f5186daf16d8b0b0693 | YES |
| 20230401083245 | wayback-crimestoppers-notice-20230401083245.html | 70,659 | 18dd301e8d5e817ffc87cc7f5d6d2499b592d1795f3e99fdaaf6c0e85e38de0e | YES |
| 20230528055902 | NONE | n/a | n/a | NO, FAILED: HTTP 429 (Wayback rate limit) on both attempts; the 1,867 byte rate limit page was deleted, not kept |
| 20230930171442 | wayback-crimestoppers-notice-20230930171442.html | 70,668 | 87ff0d06cf32b0b7091376f5f276b980e77d8c662d049e8356721c041def27bb | YES |
| 20240419063903 | wayback-crimestoppers-notice-20240419063903.html | 71,076 | b3b48b1681688d246e59c1270c1d7fafa041776a81e16ef5fab380077c64e03d | YES |
| 20240530062008 | wayback-crimestoppers-notice-20240530062008.html | 71,059 | 8c4772d9631cbce2ecceae3dbacb97b94c1deb05aaf60cb978d58270c2397858 | YES |
| 20240717173616 | wayback-crimestoppers-notice-20240717173616.html | 71,023 | bfde4734d7c5ec7a4ab949c4941627fea836df190fed07f054f779a9918e225a | YES |
| 20241103043115 | wayback-crimestoppers-notice-20241103043115.html | 71,047 | 18975c069645688d95bbf08f22896af11c92bac2d4cbe21f5a6d3e51fafa245b | YES |
| 20250116213106 | wayback-crimestoppers-notice-20250116213106.html | 70,982 | d43120823bf507396c988c69c429af1979ae0b7fa99c6f2b163972154145a1c0 | YES |
| 20250116225521 | wayback-crimestoppers-notice-20250116225521.html | 71,002 | 36b5467976e27cf9c76c5d43b3b9907539816988fcf05d89b51f4331640e0b49 | YES |
| 20250424094943 | wayback-crimestoppers-notice-20250424094943.html | 71,060 | 64227a72ed96f9078b2e1b1b9ee3e1c68a5ffca9691141dc87647e0fa2be596f | YES |
| 20250522041723 | wayback-crimestoppers-notice-20250522041723.html | 71,040 | 2826c2c96e73b8e5322bfe65dbca7a2fac0f190c6b317c6ad2a68140c6ba622e | YES |
| 20250805200825 | wayback-crimestoppers-notice-20250805200825.html | 71,079 | f7562f91bfe8f0b324fe68ddb34110e4d12541b0c3ddd45c0c1da0f09f14f934 | YES |
| 20250910054428 | wayback-crimestoppers-notice-20250910054428.html | 71,053 | 96c536b108fa56fa6be16623dc9eeb2ee7ff33fbffe38f65d22456e75293b38e | YES |
| 20251112141159 | wayback-crimestoppers-notice-20251112141159.html | 71,006 | bfe5740b33ab25d2ed3835065063d031857d60b8f0fc5736208c3e749392bf70 | YES |
| 20251213015202 | wayback-crimestoppers-notice-20251213015202.html | 71,034 | 5d7e4dc6afb94b481750f89cf42dba946da12771a12eefc442c85369157e40e8 | YES |
| 20260311070219 | wayback-crimestoppers-notice-20260311070219.html | 70,919 | 5f76ed348cc1b46f65787f6284762c7055de86073a3802cece29ddd3fcaf4b3e | YES |
| 20260520015854 | wayback-crimestoppers-notice-20260520015854.html | 71,014 | 551e9bcc83d8d8068f34956189ec970787782a8bcff9602976ee798f7151a7c5 | YES |
| 20260716104112 | wayback-crimestoppers-notice-20260716104112.html | 71,049 | 19ce7a4df8effe67136d620666eebfeccc12f3e510fd16e234a28236abdf552d | YES |

All hashes in this log were re-verified programmatically against the files on disk after the log was drafted; every logged hash matches its file.

With this pass, 25 of the 27 notice captures are held as files (Lane T's 4 plus 21 here). The 2 outstanding captures (20220630020500 and 20230528055902) failed only on the Wayback rate limit and remain a named remainder for a later pass.

## Pass summary

Downloaded and verified as the document itself: 9 files (RDAP JSON; Lane CE E03, E04, E05, E06, E07; Carlock Filing 478 via RECAP; AT&T Guidebook Part 4 Section 2 with the revision caveat; AT&T Guidebook Part 9 Section 4), plus 21 Wayback notice captures, plus the held CDX index copy.
Failed with exact errors recorded: E01 and Macomb 2021 (ilga.gov unreachable, curl exit 52, HTTP 000); ICC Attachment B (anti-bot interstitial, not the document); FY2014 Rochester audit (no direct URL exists in the register or any lane file; mirror route dead; remaining routes are portal and clerk routes outside this pass); the fresh CDX re-pull (HTTP 503, repeating the Round 3 failure); 2 of 23 Wayback captures (HTTP 429 rate limit).
Flagged to the live browser capture pass, nothing saved: E08 Maurer and E12 Preer (the register routes both there; no official PDF exists to download).
Nothing was sent, no accounts were used, nothing was purchased.
