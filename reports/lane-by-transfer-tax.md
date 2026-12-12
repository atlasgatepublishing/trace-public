# Lane BY, Round 10: Transfer Declarations and Tax Paper

## The PTAX 203 route for parcel 23-20.0-129-004, 6 Willimantic, Rochester, run to its end

Atlas Gate Publishing, Henton and Lipskis investigation
Round 10, Lane BY only. Run December 9, 2026 (CST), online only, on Terry's instruction.
Mandate: run the Illinois Department of Revenue transfer declaration route on the open data portal for the May 20, 2016 sale and the October 12, 2021 sale of 6 Willimantic, and work the Sangamon County Treasurer and Assessor traces for tax years 2012 to 2016 as far as free tools go. No FOIA work. Nothing sent. No account created. Nothing purchased.

Read first: 00-master-report.md; Round 8 Lane BG (the missing probate and the house chain); Round 9 Lane BP, Section 1 (the Recorder free road and where it ends).

Label key: Documented means an official record or dataset row read in this lane, named in the entry. Reported means a named source states it and the underlying record was not read. Alleged in a source means an unverified private or secondary source asserts it. Not found means searched by the routes named and not returned, a scoped negative only. Analysis and Inference are labeled as such.

Framing rule kept throughout: a name on a transfer declaration is a records fact about a real estate transaction. Nothing in this file states or implies that any named person committed or was involved in the murder of Norma J. Lipskis.

## 1. Headline answer

**The PTAX 203 route does not yield the 2016 seller name, and this lane can now say exactly why and exactly where the route ends.**

1. Documented: the dataset contains exactly one declaration for this parcel, in any year from 2013 to the present. That declaration is the 2021 sale, and it is captured in full in evidence. It confirms, from the State's own data, the closing end of the chain: seller ASHLEY R FLEMMING (with additional sellers flagged true, which on the earlier paper is Richard A. Baker), buyer AMANDA BROYLES, $145,000, Warranty Deed, document 2021R28023, recorded October 12, 2021, instrument dated June 22, 2021.
2. Not found: any declaration for the reported May 20, 2016 sale at $140,000, under the parcel number, under the street address, under the seller name Lipskis, under the buyer names Flemming or Baker in Rochester, under the exact price in Sangamon County in 2016, or under the Oak Hills legal description in 2015 to 2017. Eleven queries were run; every one is saved as JSON in evidence, with the query log at evidence/ptax-query-log-2026-12-09.txt.
3. Documented, the reason the route can end here without reaching the 2016 name: the Illinois Department of Revenue's own MyDec data files page states that Form PTAX-203 is filed for all real estate transfers **except those qualifying for exempt status**. A transfer that was exempt from the declaration requirement generates no row in this dataset at all. The absence of a 2016 row is therefore consistent with an exempt 2016 transfer, and the dataset, by its own design, cannot name the seller of an exempt transfer. The other readings from Lane BG Section 3B (a republication error by BlockShopper, or a transfer the assessor's sales table filters out) remain open and are not chosen here. What this lane adds is a fourth fact: whatever happened in May 2016, it left no PTAX 203, no PTAX 203-A, and no PTAX 203-B trace in the State's published data.
4. Analysis: an exempt transfer is itself a mechanism signal, stated carefully. Illinois exempt transfers include, among others, transfers by an executor or administrator in the course of administering an estate, transfers between related parties in certain forms, and transfers for no or nominal consideration. This lane does not pick one. It records that the 2016 event, if it happened as BlockShopper reported it, behaved in the State's tax paper like an exempt or non declaration transfer, not like an ordinary arm's length sale. An ordinary arm's length sale at $140,000 in May 2016 would be expected to carry a declaration, and the exact price search for Sangamon County in 2016 returned zero rows at $140,000 for any parcel.

## 2. The dataset, as published

* Documented: dataset "PTAX-203, 203-A, and 203-B," Illinois Department of Revenue, data.illinois.gov, dataset id it54-y4c6, read through its Socrata API at data.illinois.gov/resource/it54-y4c6.json. The dataset page states it contains all PTAX 203, 203-A, and 203-B records filed with the Department since January 1, 2013, updated weekly, with 183 columns. Metadata saved at evidence/ptax-dataset-metadata.json.
* Documented: the Department's MyDec data files page (tax.illinois.gov) states the files include information from every recorded Real Estate Transfer Declaration submitted through MyDec, that the datasets contain all records from 2013 to present, and that "Private and personal information has been excluded from the data pursuant to the Illinois Freedom of Information Act."
* Documented, a wrinkle worth recording plainly: despite that exclusion note, the published rows do carry the Step 4 seller name and buyer name fields, and the 2021 row for this parcel carries both names in full. The names in Section 3 below are therefore Documented as dataset fields, quoted exactly as the dataset spells them.
* Documented: the parcel number as the dataset stores it is 23-20-0129-004. The county style form 23-20.0-129-004, the digits only form, and a 23-20-129-004 variant each return zero rows. Every query in this lane was run against the stored form after the first row established it.

## 3. The one row the dataset holds for this parcel, in full

Documented, declaration ID 20211008403842, status "Deed Recorded," saved at evidence/ptax-query-document-2021R28023.json and evidence/ptax-query-pin-23-20-0129-004.json:

| Field | Value as published |
|---|---|
| Document number | 2021R28023 |
| Date recorded | October 12, 2021 |
| Instrument date | June 22, 2021 |
| Instrument type | Warranty Deed |
| Full address | 6 WILLIMANTIC RD ROCHESTER, IL 62563 |
| Primary PIN | 23-20-0129-004 |
| Township, county | Rochester, Sangamon |
| Lot size | 91 x 150, Dimensions |
| Full consideration | $145,000 |
| Net consideration | $145,000 |
| Transfer tax | $217.50 total ($145.00 state, $72.50 county), 290 stamps |
| Seller name (Step 4) | ASHLEY R FLEMMING |
| Additional sellers | true |
| Buyer name (Step 4) | AMANDA BROYLES |
| Additional buyers | false |
| Preparer | SUZANNE DAUGHERTY, CORNERSTONE TITLE GROUPE, 3201 PLEASANT RUN STE A, SPRINGFIELD, IL |
| Principal residence | true |
| Property advertised | true |
| Sale between related parties | false |
| Court ordered, short sale, bank REO, auction flags | all false |
| Legal description | Lot 4 in Oak Hills, a subdivision of the northwest quarter of the northeast quarter of Section 20, Township 15 North, Range 4 West of the Third Principal Meridian, Sangamon County, Illinois, with the standard coal, oil, gas and mineral exception |

Findings from this row:

* Documented: it independently confirms the county tool line carried since the second live browser pass (October 12, 2021, $145,000, Warranty Deed, 2021R28023, Broyles) from a second, separate official source, the State's declaration data.
* Documented: it supplies one fact no earlier lane held, the instrument date of June 22, 2021. Analysis: that date sits three days before the June 25, 2021 date in the Sangamon Sun's first 2021 item, which reported $150,000. The June item therefore most likely reflects the June closing of the same transaction that was recorded in October at $145,000, with the price misstated or preliminary in the republication. That reading fits Lane BG's anomaly two (Section 3C of Lane BG) and narrows it: one transaction, signed June 22, 2021, recorded October 12, 2021. The $150,000 figure itself remains unexplained and is not resolved here.
* Documented: "additional sellers: true" is consistent with the two seller paper every earlier lane carried (Ashley R. Flemming and Richard A. Baker). The dataset names only the first seller in its Step 4 field, so Baker's name on this declaration is consistent with, but not independently proven by, this row. Label for Baker on the 2021 sale: Reported (Sangamon Sun and the county tool line), not Documented by this dataset.
* Documented: no state exemption is recorded on this row, and none of the special condition flags (related parties, court ordered, estate style flags in the Line 10 series) is set. On its own paper, the 2021 sale was an ordinary advertised arm's length sale.

## 4. The 2016 hunt, query by query

Every query below is Documented as run, with its JSON saved in evidence. "Zero rows" is a dataset result, not a claim about the Recorder's index, which has still never been searched by any lane (Lane BP, Section 1B).

1. By parcel number 23-20-0129-004, all years, ordered by recording date: exactly 1 row, the 2021 row above.
2. By full address beginning "6 WILLIMANTIC": exactly 1 row, the 2021 row.
3. By street name Willimantic (8 rows returned, covering the street): only one row is No. 6, the 2021 row. No 2016 row exists for any Willimantic address in the dataset.
4. By seller name containing LIPSKIS, statewide: 6 rows. None is in Sangamon County and none touches this parcel. The rows are a Dean Lipskis selling in Chicago (recorded February 17, 2016, $266,000) and in Lombard (2025), an Aldona B. Lipskis in Wood Dale (2022), an Edmund A. Lipskis in St. Charles (2026, twice, once as trustee), and a Lynn O. Lipskis in Chicago (2017). Label: Documented as dataset rows. No source obtained connects any of those people to Norma J. Lipskis of Rochester, and this lane does not merge them with her family. They are recorded here only so the negative for Sangamon County is complete and the name collisions are flagged for any future reader.
5. By buyer name containing LIPSKIS, statewide: 1 row, St. Charles, 2026, unrelated on its face.
6. By buyer name containing FLEMMING, Sangamon County: 4 rows, recorded 2022 to 2023, buyers Alexander L., Michael L., Caleb M., and Nicole Ann Flemming, in Springfield and Clearlake. None is Ashley R. Flemming, none is in Rochester, and none is this parcel. Not found: any declaration with Ashley R. Flemming as buyer, in any county, in any year. That is the sharpest single negative in this lane: if Flemming had bought 6 Willimantic in an ordinary declared sale in 2016, this is the query that would show her, and it shows nothing.
7. By Baker as seller or buyer, Rochester: 6 rows. None names Richard A. Baker and none is this parcel.
8. Sangamon County, full consideration exactly $140,000, recorded in calendar 2016: zero rows, for any parcel in the county.
9. Legal description containing OAK HILLS, Rochester, recorded 2015 to 2017: 1 row, 28 Mishawaka Dr, recorded December 28, 2017, unrelated parties.
10. PTAX 203-A supplemental primary PIN and PTAX 203-B supplemental primary PIN, each equal to 23-20-0129-004: zero rows each. No supplemental declaration of either kind touches this parcel.

Conclusion for the 2016 question, stated at the strength the paper supports: **Not found, on a route that is now exhausted.** The declaration data holds no 2016 transfer for this house in any form the State publishes. Combined with the Department's own statement that exempt transfers file no PTAX 203, the route ends at the exemption boundary. The 2016 seller name, if the 2016 transfer happened, sits in the one place it always sat: the Sangamon County Recorder's index and the deed itself, behind the live session Lane BP specified step by step in its Section 1D. This dataset cannot substitute for that pull, and nothing in this file should be quoted as "the State has no record of the 2016 sale." The State has no *declaration* for it. Those are different statements, and the difference is the finding.

## 5. The Treasurer and Assessor traces, tax years 2012 to 2016

* Documented as a route result, carried and rechecked against Lane BP Section 1A: the county's own Recorder landing page links a Property Tax Search (tax.co.sangamon.il.us) and a GIS Parcel Viewer. Lane BP fetched the Property Tax Search home page by text fetch and obtained a welcome and disclaimer page with no parcel form and no parcel result, and fetched the GIS viewer as an application shell only. The parcel level search behind both is a session based interactive application that a text fetch cannot submit.
* Result for this lane, labeled by route: owner names by tax year for 2012, 2013, 2014, 2015, and 2016 are **Not found by the text route**, for the same tool reason Lane BP documented, not because the records do not exist. No tax bill name, mailing address, exemption history, or sales table for any of those years was obtained in this lane, and none is claimed.
* The live session that would run this trace is the one Lane BP specified at its Section 1D, steps 8 and 9: Property Tax Search by parcel 23-20.0-129-004, screenshot the parcel page and the Treasurer view for each tax year 2012 to 2016, then the GIS Parcel Viewer with the parcel entered as digits only, 23200129004. It needs a live browser and was not run here. This lane adds one cross check to that session plan, from Section 1 of this file: because the declaration data now shows no declared transfer before 2021, a tax bill name change between 2013 and 2017, if the Treasurer view shows one, would be independent evidence of an exempt or undeclared transfer and would date it to a tax year. A tax bill that stays in the Lipskis name through 2016 and changes only later would cut the other way. Either result is informative, which is why the trace stays on the route list even though the declaration route is closed.

## 6. What remains open after this lane

1. The 2016 grantor name and legal capacity. Unchanged. Recorder index, live session, Lane BP Section 1D. This lane narrows the mechanism table in one respect only: an ordinary declared arm's length sale in 2016 is now the least consistent reading of the combined paper, because it is the one mechanism that should have produced a declaration and did not.
2. Whether a June 2021 document exists beside 2021R28023. The declaration data holds one 2021 row only, instrument dated June 22, recorded October 12. Analysis: on this paper the doubled 2021 sale in the republications is one transaction with two dates (signing and recording) and one misstated price, not two sales. The Recorder index pull would confirm it, but the declaration route supports no second 2021 transfer.
3. The tax year owner trace, 2012 to 2016. Open, live session only, Section 5.

## 7. Evidence inventory

Evidence folder: evidence/ inside this lane folder. All files are dataset downloads or query results, saved exactly as the API returned them. No screenshots exist in this lane; the API responses are the records themselves, not page renderings.

1. ptax-dataset-metadata.json: the dataset's own Socrata metadata, 183 columns.
2. ptax-query-document-2021R28023.json: the 2021 declaration row by document number.
3. ptax-query-pin-23-20-0129-004.json: all rows for the parcel, one row.
4. ptax-query-address-6-willimantic.json: all rows for the street address, one row.
5. ptax-query-willimantic-street.json: all rows for Willimantic Rd, Rochester, 8 rows.
6. ptax-query-seller-lipskis.json: seller name Lipskis, statewide, 6 rows.
7. ptax-query-buyer-lipskis.json: buyer name Lipskis, statewide, 1 row.
8. ptax-query-buyer-flemming-sangamon.json: buyer name Flemming, Sangamon County, 4 rows.
9. ptax-query-baker-rochester.json: Baker as seller or buyer, Rochester, 6 rows.
10. ptax-query-sangamon-140000-2016.json: Sangamon County, $140,000, recorded 2016, zero rows.
11. ptax-query-oakhills-2015-2017.json: Oak Hills legal description, Rochester, 2015 to 2017, 1 row.
12. ptax-query-log-2026-12-09.txt: this lane's query log, including the dataset's own scope statements and the PIN format finding.

## Closing statement

The transfer declaration route is closed, and it closed with a useful answer rather than the name it was sent for. The State's published declaration data for parcel 23-20-0129-004 contains one record only: the 2021 Warranty Deed, document 2021R28023, Ashley R Flemming selling to Amanda Broyles for $145,000, instrument dated June 22, 2021 and recorded October 12, 2021, which confirms the known end of the chain from a second official source and explains the June against October conflict in the republications as a signing date against a recording date. For May 2016 the data is silent under every query that could have spoken: parcel, address, street, seller name, buyer names, exact price, legal description, and both supplemental forms. Because the Department of Revenue states on its own page that exempt transfers file no PTAX 203, that silence is consistent with an exempt 2016 transfer and is not evidence that no transfer occurred. The 2016 seller name remains where Lane BG and Lane BP left it: in the Sangamon County Recorder's index, reachable by the live session Lane BP specified, and by no free text route this investigation has found.
