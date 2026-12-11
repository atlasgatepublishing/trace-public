# Second Pass, Part 5: Orphan and Single-Mention Sweep

Independent fresh-eyes audit, December 9, 2026. Nothing was sent, no one was contacted, nothing was purchased. The DO-NOT-PUBLISH-tipster-materials folder was not entered or grepped at any point.

## Method and counts

- Universe: authored .md files under the investigation root, excluding the DO-NOT-PUBLISH folder, */work/*, */ocrvenv/*, ocr-text, transcript-chunks, node_modules, and .hatch-browser. The raw find returned 205 .md files. For mention counting, duplicate copies filed under */evidence/* and the podcast transcript files were also excluded, because a copied file is not a second mention: core authored universe, 138 files.
- Extraction was scripted (grep and Python over the core universe), by category:
  - Persons: 2,795 distinct capitalized two-word sequences, 1,419 of them in exactly one file. A second pass kept only names whose surname occurs 3 or fewer times in the whole corpus (a name followed under a surname-only form fails this test and was dropped): 313 candidates hand-judged.
  - Dollar figures: 228 distinct, 129 single-file.
  - Dates in "Month day, year" form: 667 distinct, 265 single-file.
  - Document and instrument numbers: deed document numbers (20##R#####), case numbers, ticket numbers, PTB and file numbers, EIN and MLS numbers extracted separately; 11 distinct case/document patterns in the first pass, plus the full deed-number set (2013R12170, 2021R17410, 2021R17411, 2021R28023, 2023R17244).
  - Street addresses: 16 distinct in the pattern used, 8 single-file. Parcel numbers: 17 distinct in the full set.
- Total candidates examined across categories: about 1,830 single-mention candidates. All but the items in Section A were discarded as noise: budget and payroll table cells (the bulk of the dollar singletons, chiefly Lane I and Lane AC), board and committee membership lists, other cold cases and comparator cases (Lane V, Lane AK, Lane CP context rows other than the one kept), bibliography and citation entries, font and PDF-producer names in the metadata lanes, Whisper transcription garbles, and hypothetical or derived dates (academy start dates derived in Lane AA, issue dates in Lane AD's pull plan).
- Follow-up test: every candidate kept was re-grepped across all authored files under variant forms (surname only, number without leading zeros, address without suffix) before being called orphaned. Items followed under another form were dropped and are not listed. Two near-misses dropped on this test, for the record: the Illinois Liquor Control Commission lookup (seeded in Lane BQ, then actually run in Round 10 Lane BX, "WALLED") and the assumed-name newspaper publication notices (seeded in Lane BQ, then mapped in Round 10 Lane BR, Section 13.6).

## A. Orphaned mentions

Each item appears in exactly one authored file (or one round's files, where noted) and is never followed, tested, or mentioned again anywhere else in the authored record.

### A1. Jacqueline L. Henton and the 70 Taft Drive sale
- Where: round-7-lead-chasing/sublane-a-rochester-hentons/sublane-a-rochester-hentons.md:67; also round-7-lead-chasing/lane-ba-linkage-matrix/lane-ba-linkage-matrix.md:230 (same round, nothing later).
- What it is: a reported Sangamon Sun / BlockShopper item that Jacqueline L Henton sold 70 Taft Drive, Rochester, on August 12, 2021, for $230,000 (the $230,000 figure is also a dollar singleton). Identity and any relationship to Andrew Henton are unproven on the face of the lanes that carry it. It was promoted to a seed (round-8-seeds.md:90, seed 65, "a Henton cluster lead for the full name search") and then never appears in any Round 8 to Round 12 file.
- What would close it: the full name search the seed itself specified, plus a Recorder chain for 70 Taft Drive, either identifying her or killing the cluster lead on paper.

### A2. Matthew C. Henton at 132 Carefree Drive, Chatham
- Where: round-7-lead-chasing/lane-ba-linkage-matrix/lane-ba-linkage-matrix.md:59, and nowhere else.
- What it is: an aggregator snapshot (addresses.com, alleged in a source, not relied on) giving a "last known address association, as Matthew C. Henton" at 132 Carefree Dr, Chatham. The same lane's Camelot Drive material names a Matt C Henton as an alleged relative of William F. Henton, but the Carefree Drive address itself is never tested, confirmed, or mentioned again.
- What would close it: the same portal and deed work that closes the Camelot Drive conflict (Round 8 seeds 29 and 36), run on the Chatham address, or an explicit decision to drop the aggregator association as unreliable, recorded in the linkage matrix.

### A3. 3930 Walnut Street North, Springfield, the Lipskis Springfield address
- Where: round-12-back-rooms/lane-ch-other-indexes/lane-ch-other-indexes.md:92 (Q9 results table), and nowhere else.
- What it is: a FamilyTreeNow people-records page, captured as Lane CH Evidence 01 and labeled "NEW," carrying both Norma Lipskis and Eugene Lipskis entries with Rochester and Springfield addresses. It is the only street address in the authored record tying the couple to Springfield, and it lands in the final round with no follow-up. It is also the first concrete paper that could feed the dropped move-date seed (Section B, item B14).
- What would close it: a Recorder and directory check on 3930 Walnut St N (ownership dates for the Lipskis name) to fix when the couple held the Springfield address and when they left it.

### A4. The Erika Woods Facebook post
- Where: round-12-back-rooms/lane-ch-other-indexes/lane-ch-other-indexes.md:112, and its own findings row at line 207 of the same file. No other file mentions it.
- What it is: a Facebook post by Erika Woods, posted July 20, 2026, surfaced at rank 0 on the "lead agency" query, whose summary speculates about a person named Norma, a team, and which law enforcement agency received documents from them. Lane CH itself declined to adopt it (no surname, place, or case identifier in the summary) and logged it as a link and generic descriptor only. No later file tests the full post text against the case.
- What would close it: one read of the full post at the URL Lane CH logged, recorded as either a case source or a closed false match. Until then it sits as an untested possible public claim about document transfer, which is a live question in this investigation.

### A5. Matthew Crowder, arrested in Rochester two weeks before the homicide
- Where: round-12-back-rooms/lane-cp-crime-context-2013/lane-cp-crime-context-2013.md:142, and nowhere else.
- What it is: the July 2013 Rochester Police Beat entry, carried in Lane CP's crime-context table, recording that Matthew Crowder of Springfield was arrested for alleged employee theft at the Phillips 66 station (a 6 pack of beer stolen on July 12, 2013). He is the only named arrestee in the 2013 Rochester beats other than the homicide entry itself, and no lane runs his name against any court, jail, or news record.
- What would close it: a single Judici and news sweep on the name to confirm the theft case's disposition and record, on paper, that nothing connects it to the Lipskis case, or surface a connection if one exists.

### A6. Ticket number 0000188642 on Henton's 2024 citation
- Where: 00-master-report.md:162, and nowhere else in the authored record.
- What it is: the master report gives the 2024 fail-to-reduce-speed case in full, including "ticket 0000188642," Judge Schmidt, and Assistant State's Attorney Brandon Phetsadasack. The case itself (2024TR011648) is followed in 27 places, but the ticket number appears only here; no lane file carries it, so the master report's most specific identifier for that citation rests on a single uncorroborated line. (The companion 2026 ticket, 8000116531, is not orphaned: it appears in 6 places.)
- What would close it: one lane-level capture of the 2024TR011648 docket or citation showing the ticket number, filed with the Henton record.

### A7. Deed document number 2023R17244, and the missing number it stands next to
- Where: round-7-lead-chasing/sublane-b-mechanicsburg-parcel/sublane-b-mechanicsburg-parcel.md:46, and nowhere else.
- What it is: CountyOffice prints document number 2023R17244 for the neighboring Lot 15 parcel's September 2023 warranty deed. The lane uses it only "for scale," to show the data exists, while recording in the same paragraph that the November 7, 2022 transfer of the tasked parcel (24-08.0-226-006) has no document number, seller name, book and page, or instrument number in any fetched source. The example number was never used again, and the gap it was illustrating is still open.
- What would close it: the Recorder or Tapestry pull already specified in Round 8 seed 31, producing the 2022 transfer's own document number and seller name.

### A8. Aaron Conard, author name in a produced PDF's metadata
- Where: round-4-leads/lane-ai-digital-footprint/lane-ai-digital-footprint.md:107, and nowhere else.
- What it is: in Lane AI's metadata table of produced county documents, one PDF (blob_4012204742658306330_17_g1bg.pdf, created July 6, 2023) carries the author name Aaron Conard, the only personal author name in that table that no file identifies. Lane AI ran identity verification seeds for other metadata names (the Milhiser flag, Section B) but never for this one.
- What would close it: the same one-step county directory or payroll check Lane AI specified for its other metadata names, or a recorded decision that a form PDF's author field is not worth identifying.

## B. Dropped follow-up statements from the addenda and seed files

Method: every seed, next-step, route, "still to," "not yet," and follow-up statement in the round master addenda (Rounds 2 to 10; Rounds 11 and 12 have no master addendum in the authored set), the dedicated seed files (Round 5 seeds, Round 6 seeds Lane AQ, Round 7 seeds Lane AW, Round 8 seeds, Round 10 seeds Lane BQ, Round 11 seeds Lane CC), and lane closing sections was tested by keyword and variant-form grep against all authored files of later rounds. Statements that any later file mentions again, even in aggregate (for example Lane CC Part 1D carrying "the whole Lane E and Lane M acquisition stack," or Lane CC A11 carrying the screenshot pass), were dropped from this list. The statements below are the ones no later file ever mentions again. Line numbers are the line in the file named.

### From the Round 8 seed list (round-7-lead-chasing/round-8-seeds.md), never mentioned in Rounds 9 to 12

B1. Line 125: "92. G2, John Milhiser identity verification, before the name is used anywhere (kept separate from seed 98 by Lane AI's own instruction)."
B2. Line 126: "93. G3, Gmail header capture for the November 30, 2026 GovQA replies and the December 2, 2026 R008293 reply."
B3. Line 127: "94. G4, legacy .doc summary metadata extraction, six files."
B4. Line 128: "95. G5, ILGA direct check of 50 ILCS 205/25."
B5. Line 131: "98. G8, the Downstate Local Records Commission framework check on the Milhiser name (Sublane D's minutes sweep found no Sheriff or Rochester entry at all, which narrows but does not close this framework item)."
Note on B1 to B5: the whole Lane AI verification family (G2 to G8) disappears after this list. The underlying facts are still in Lane AI and the Round 7 lead registry, but no Round 9 to 12 file, including the Round 10 source map and the Lane CC exhaustion statement, carries any of these five items forward. The permanent-retention statement for police misconduct records still rests, so far as the authored record shows, on the FindLaw reproduction Lane AI flagged in B4.
B6. Line 76: "51. AQ D2, Henton pay table, year by year."
B7. Line 78: "53. AQ D4, fee exposure calculation."
B8. Line 111: "82. AQ F16, Rochester PD sex offender registration records, 2013." (The ISP registry as a source is mapped in Round 10 Lane BR Section 11.9; the Rochester PD's own 2013 registration records as a records-draft item, which is what this seed names, is never mentioned again.)
B9. Line 90: "65. Jacqueline L. Henton's sale at 70 Taft Dr, Rochester (Lane BA): a Henton cluster lead for the full name search, identity and any stated relationship unproven." (Same item as orphan A1.)

### From the Round 5 seed list (round-4-leads/lane-ah-round5-seeds/round-5-seeds.md), never mentioned in Rounds 6 to 12

B10. Line 124: "Rochester's 2013 email system, public half (Lane AI Section 9, seed 8, carried in full). Route: public web, Village site and platform history. Nothing public describes the Village's email provider, retention, or migration history in 2013 or now, labeled not found; the direct question set rides with the Rochester log draft in Group 5."
B11. Line 128: "FBI Laboratory Handbook of Forensic Services, current edition check (Round 3 Lane T blocked route 6, still not run). Route: public web. The full handbook located in Lane T is the 2007 edition, labeled as the most recent full edition located." (Round 11 Lane CE works the forensics question at length and never mentions the handbook edition check; the submission rules cited in the file still rest on the 2007 edition without the check this seed required.)
B12. Line 110, carried at round-8-seeds.md:128 as B4 above, originates here: "ILGA direct check of 50 ILCS 205/25 (Lane AI blocked route 6)."

### From the Round 10 seed list (round-9-board-seeds/lane-bq-round-10-seeds/lane-bq-round-10-seeds.md), not carried into Lane CC's Round 11 seeds and not run by any Round 10, 11, or 12 lane

B13. Line 14: "8. Harris as affiant or witness (BO seed 6, BJ-F merged). A court records sweep for Special Investigator Justin Harris, Illinois Attorney General's Office, 2024 to present, as affiant or witness. This could produce the first public statement by Harris himself. Records only, no contact." (Round 10 Lane BW records a generic negative for named persons "as a party, a witness, an affiant, or a subject" in appellate opinions; that is a different and narrower test, and Lane CC does not carry this seed.)
B14. Line 54: "33. The Springfield to Rochester move date (Round 6 seed S16, carried). Property, directory, and church paper could fix when Norma and Gene Lipskis moved from Springfield to Rochester. No lane has run it." (First seeded as S16 in round-6-public-voice/lane-aw-round-7-seeds/lane-aw-round-7-seeds.md, the move item; carried through Lane BQ; absent from Lane CC and from every Round 10 to 12 lane. Orphan A3 is the first paper that could feed it.)
B15. Line 17: "11. Village Board minutes name search, 2005 to 2014 (BN seed 5). A full name search for Lipskis and Petticoat across the Village minutes run, for licensing, complaints, or any board level trace of the restaurant's end."
B16. Line 23: "14. ISP laboratory successor draft (BK seed 4). A named Illinois State Police laboratory log and report index item, keyed to whichever agency's FBI submission answer comes back first."
B17. Line 50: "32. Village site recovery check (BO seed 2). The 2019 and 2020 Rochester minutes PDF sweep, including a hunt for Harris's detective appointment motion, when the Village site returns."

### Statements tested and cleared (not dropped)

For the record, the largest carried statements were checked and are not in Section B because later files do mention them: the Recorder session, the Clericus Magnus probate pull, the tax portal owner names, the SOS entity run, the GenealogyBank subscription decision, the Part 2 capture protocol, SCSO annual reports 2019 to 2022, Harris travel money, the FOIA log draft, the evidence and property log drafts, the screenshot pass, the Lincoln Library complex, the DBA certificate pull, the Hovey family paper, and the Tracy A. Flemming aggregator lines all reappear in Lane CC or in Round 10 to 12 lanes. The nine remaining Wayback captures of the Crime Stoppers notice (Round 5 seeds, line 126) were also cleared: Lane H's 27-capture text-stable finding, confirmed in Round 10 Lane BU at line 87, closes the diff in substance.

## Summary counts

- Authored files scanned: 205 found, 138 in the core mention universe.
- Single-mention candidates examined: about 1,830 across persons, dollars, dates, document numbers, addresses, and parcels; 313 person candidates survived the surname-rarity filter to hand judging.
- Section A orphans reported: 8.
- Section B dropped follow-up statements reported: 17 (B1 to B17, with B12 cross-referencing B4).
