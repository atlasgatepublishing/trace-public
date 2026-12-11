# Lane CP: The Crime Context of 2013

## Robberies, break ins, and burglaries around 6 Willimantic Drive, Rochester, Illinois, 2012 to 2014

Atlas Gate Publishing investigation, Henton and Lipskis, Round 12, Lane CP
Prepared December 9, 2026 (CST)
Status: Internal research document. Not for publication in this form.
Question (Terry): how many robberies, break ins, and burglaries were there around where Norma Lipskis lived, at that time? She lived at 6 Willimantic Drive, Rochester, Illinois, and was killed on July 25, 2013.
Basis read first, in full: Round 3 Lane V (profile sweep, eight counties, 2008 to 2018) and Round 10 Lane BU (Wayback full depth, including its eight saved 2013 Police Beat captures). Shared inputs read only. Nothing was sent, no one was contacted, no FOIA was drafted, no account or purchase was used.

Labels used throughout: **Documented** (an official data file or a captured page held in `evidence/`), **Reported** (a named news or secondary source, text only, registered in Section 8), **Alleged in a source**, **Not found** (searched, route stated).

### Answer in one paragraph

**Documented:** In the village reporting area itself, the numbers are in single figures. The Illinois State Police I-UCR datasets, held as files in this lane, give Rochester Police Department: robbery 0 in 2012, 0 in 2013, 0 in 2014; burglary (all burglary, residential and other combined in the Index table) 2 in 2012, 5 in 2013, 4 in 2014; larceny theft 7 in 2012, 12 in 2013, 9 in 2014. The department's own 2013 Police Beats, held as captures, name the individual 2013 cases behind numbers of that size: one residential burglary in June (Melody Drive, daytime, rear window, $120 cash), one business burglary in February (Frosty Treats, window entry, tools), one apartment burglary in November (100 block East Main, rear door kicked in), plus vehicle burglaries and thefts, and no robbery and no home invasion in any 2013 beat. The surrounding Sangamon County Sheriff reporting area (the unincorporated county, population about 37,000, not the village) is larger: robbery 23, 16, 9 and burglary 286, 234, 170 across 2012, 2013, 2014, falling each year. Sangamon County as a whole fell the same way: burglary 2,043 in 2012, 1,650 in 2013, 1,349 in 2014. No source obtained documents a cluster of break ins around Rochester in 2012 to 2014, and no source obtained documents any incident or series in Rochester in those years targeting elderly residents living alone. Section 7 states the pattern verdict and the comparison with Lane V.

---

## 1. Categories, kept separate as ordered

Illinois and UCR categories do not map one to one onto the words in Terry's question, so the mapping is stated once and then held:

| Terry's word | Category used in this lane | What it is |
|---|---|---|
| Robbery | Robbery (Index offense) | Taking property from a person by force or threat. A person crime, not a break in. |
| Break in / burglary | Burglary (Index offense) | Unlawful entry of a structure to commit a felony or theft. The I-UCR Index table in Section 2 does **not** split residential from other burglary; where a source does split them, the split is shown. |
| Residential burglary | Residential burglary | Burglary of a dwelling. Separated wherever the source separates it (Police Beats, Section 4). |
| Home invasion | Home invasion (720 ILCS 5/19-6) | Entry of an occupied dwelling knowing someone is present, with force, threat, or injury. A separate Illinois offense, **not** an Index offense in the I-UCR tables, so it does not appear in Sections 2 and 3 at all. Searched for separately in the beats and news (Sections 4 and 6): **Not found** in Rochester, 2012 to 2014, in any source obtained. |
| Theft | Larceny theft (Index offense) | Taking property without unlawful entry and without force on a person. Retail theft and theft from a vehicle interior reached without entry sit here or in burglary from vehicle depending on the source; each table states its source's own label. |

Limits that apply to every UCR and I-UCR number below: reporting is voluntary; the SRS hierarchy rule counts only the most serious offense in a multiple offense incident, so a burglary committed during a homicide or a robbery can disappear from the burglary column; agency boundaries differ (the Rochester PD figures cover the village population the dataset states, 3,786 to 3,818; the Sheriff figures cover the unincorporated county population the dataset states, about 36,600 to 37,100; neither is "the Rochester area" as a resident would draw it, and rural Rochester addresses outside the village limits fall in the Sheriff's numbers, not the village's); and an Index burglary count mixes homes, businesses, garages, and other structures unless the source splits it.

---

## 2. Source 2 first, because it is the strongest file: Illinois State Police, Crime in Illinois, I-UCR datasets

**Documented.** The ISP publishes, for each year, an Index Crime Offense dataset (xlsx) covering that year and the prior year. All three files were downloaded from isp.illinois.gov on December 9, 2026 and are held as themselves in `evidence/`:

| File in evidence/ | ISP source file | Years carried |
|---|---|---|
| `isp-cii-2012-2011-index-crime.xlsx` | `Internet_Crime_12_11.xlsx`, Crime in Illinois 2012 | 2012 and 2011 |
| `isp-cii-2013-2012-index-crime.xlsx` | `IndexCrimeOffenses_Data_13_12.xlsx`, Crime in Illinois 2013 | 2013 and 2012 |
| `isp-cii-2014-2013-index-crime.xlsx` | `IndexCrimeDrugArrestData_14_13.xlsx`, Crime in Illinois 2014 | 2014 and 2013 |
| `isp-cii-2013-sectionI.pdf` | `cii13_SectionI_Pg11_to_188.pdf`, Crime in Illinois 2013, Section I (the printed County Totals, Sheriff's Offices, Police Departments tables) | 2013 |
| `isp-cii-2012-datalayout.pdf` | Index Crime and Drug Arrest Data Record Layout | field definitions |

Field key (from the datasets' own headers): `Rob` robbery offenses, `Burg` burglary offenses, `Larc` larceny theft offenses, `Murder` murder offenses. These are offenses reported, not arrests (the arrest columns, prefixed `A`, are not used in the tables below except where noted). `Verified` is the dataset's own flag.

### 2A. Rochester Police Department (village reporting area)

| Year | Population as dataset states | Robbery | Burglary (all) | Larceny theft | Murder | Verified flag |
|---|---|---|---|---|---|---|
| 2012 | 3,818 | 0 | 2 | 7 | 0 | (see note) |
| 2013 | 3,786 | 0 | 5 | 12 | 1 | Y |
| 2014 | 3,786 | 0 | 4 | 9 | 1 (see flag) | Y |

**Documented discrepancy, shown both ways as ordered, not reconciled:**

1. **Rochester PD has no row at all in the 2012 dataset** (`isp-cii-2012-2011-index-crime.xlsx`). In that file the Sangamon County agency list runs Riverton PD, then Sangamon Co SO, with no Rochester PD row between them, while neighboring agencies (Auburn PD, Chatham PD, and others) do appear. The 2012 figures in the table above come only from the 2013 dataset, which retroactively carries a Rochester PD 2012 column (population 3,818, robbery 0, burglary 2, larceny 7, murder 0). So, exactly as the data states it: in the publication for 2012 the department is absent (non reporting or not published for that year in that file); in the publication for 2013 the department appears with 2012 comparison figures. This lane does not choose between "did not report in 2012" and "reported late"; the files show the absence and the later appearance, and both are stated.
2. **The 2014 dataset carries Rochester PD Murder14 = 1 and Murder13 = 1.** The 2013 figure of 1 matches the Lipskis homicide (July 25, 2013). No second Rochester PD homicide in 2014 was found in any source obtained in any round (Lane V, Section 2B: the department's only unsolved homicide in public sources is this one, and no 2014 Rochester homicide appears in the Crime Stoppers archive, the Sheriff's cold cases page, or news searches in this lane). The 2014 murder figure is reported here exactly as the dataset states it and flagged as **unexplained on the public paper**: it may be a carryover, a reclassification, or a reporting artifact, and this lane states no cause. It does not affect the robbery, burglary, or theft counts, which are the subject of this lane.
3. Revisions between editions exist elsewhere in the same files and are the reason both editions are cited: for example Chatham PD burglary 2012 is 9 in the 2012 dataset and 10 in the 2013 dataset, and Chatham larceny 2012 is 45 in the 2012 dataset and 49 in the 2013 dataset. Where the Rochester and Sheriff 2012 to 2014 figures appear in two editions, they agree (Rochester 2013: burglary 5, larceny 12, robbery 0 in both the 2013 and 2014 datasets; Sheriff figures likewise agree across editions), except for the Rochester absence in the 2012 edition noted above.

**What the I-UCR Index table cannot give:** any residential versus other burglary split, any home invasion count (not an Index offense), and any street level geography. The split for 2013 comes from the Police Beats in Section 4.

### 2B. Sangamon County Sheriff's Office (unincorporated county reporting area)

| Year | Population as dataset states | Robbery | Burglary (all) | Larceny theft | Murder |
|---|---|---|---|---|---|
| 2012 | 37,117 | 23 | 286 | 543 | 2 |
| 2013 | 36,949 | 16 | 234 | 459 | 0 |
| 2014 | 36,633 | 9 | 170 | 358 | 1 |

**Documented.** Verified flag Y in all three datasets. This reporting area surrounds Rochester on every side and includes rural Rochester addresses, but it also includes every other unincorporated part of Sangamon County; it is not a Rochester count and must not be read as one. Its trend is down on all three categories across the three years.

### 2C. Sangamon County total (all agencies in the county combined, dataset row type Z)

| Year | Robbery | Burglary (all) | Larceny theft | Murder |
|---|---|---|---|---|
| 2012 | 292 | 2,043 | 5,958 | 13 |
| 2013 | 311 | 1,650 | 5,255 | 5 |
| 2014 | 272 | 1,349 | 4,920 | 6 |

**Documented, with a stated internal difference:** the 2013 dataset's own county total row gives Sangamon burglary 2012 as 2,046, against 2,043 in the 2012 dataset, and larceny 2012 as 5,969 against 5,958. Both numbers are shown here (2012 dataset first, as the edition of the year) and neither is silently preferred; the difference is 3 burglaries and 11 larcenies in a county total of thousands and changes no conclusion. County totals are dominated by Springfield PD (for scale, 2013: robbery 287, burglary 1,304, larceny 4,458) and are context only.

### 2D. Nearest comparable village department, for scale: Chatham PD

| Year | Robbery | Burglary (all) | Larceny theft |
|---|---|---|---|
| 2012 | 1 | 9 (2012 dataset) / 10 (2013 dataset) | 45 / 49 |
| 2013 | 1 | 29 | 89 |
| 2014 | 1 | 16 | 65 |

**Documented.** Chatham (population about 12,000, roughly three times Rochester's) shows the same order of magnitude and the same kind of year to year swing on small numbers. Rochester's 2, 5, 4 burglary run is not, on this comparison, an unusual village series.

---

## 3. Source 1: FBI UCR and Crime Data Explorer

**Agency identification: Documented.** The FBI CDE agency list for Illinois was downloaded from the CDE API on December 9, 2026 and is held in `evidence/` as `fbi-cde-agency-list-IL-DEMO.json`. It states:

| Agency | FBI ORI | County | NIBRS start date as API states |
|---|---|---|---|
| Rochester Police Department | IL0840900 | Sangamon | 2020-11-01 |
| Sangamon County Sheriff's Office | IL0840000 | Sangamon | 2021-01-01 |

**Offense counts from CDE: Not obtained, block recorded.** The CDE summarized and SRS agency endpoints attempted on December 9, 2026 (URLs in Section 9) returned the CDE "Not Found" page for both ORIs for 2012, 2013, and 2014, and the FBI CIUS Table 8 Illinois xls downloads attempted from ucr.fbi.gov returned HTML error pages, not spreadsheets, and were deleted rather than held as false evidence. No FBI agency level number is therefore presented in this lane, and none is borrowed from a secondary site and dressed as FBI data. Two consequences are stated plainly: (1) the FBI numbers for these agencies for 2012 to 2014, in the CIUS publications, derive from the same agency submissions that feed the Illinois I-UCR program, so the ISP datasets in Section 2 are the same underlying reporting stream obtained from the state publisher as files; Lane V (Section 6, item 5) likewise found no Rochester row in the FBI UCR table it searched in Round 2, which is consistent with the Rochester absence in the ISP 2012 dataset. (2) Any FBI figure for Rochester or the Sheriff for these years that Terry wants in print should be pulled from the printed CIUS Table 8 (Illinois, by city / by county) in a library or live browser session and checked against Section 2, not taken from an aggregator.

Secondary presentations of FBI data that were seen in search text only (Property Crime Trends agency pages, City Data style rate tables, crimebypostcode) are **TEXT ONLY, NOT CAPTURED** and are registered in Section 8; none of their numbers is used in any table in this report.

---

## 4. Source 3: The Rochester PD Police Beat archive, 2013, extracted in full

**Documented.** Lane BU (Round 10) located and downloaded the department's monthly Police Beat posts on rochesterilpolice.com from their Wayback Machine captures of September 6, 2015. The eight capture files are held in this lane's `evidence/` (copied unchanged from Lane BU's evidence, which remains the original):

| Capture file | Beat covered |
|---|---|
| `capture-rpd-january-2013-police-beat-20150906.html` | January 2013 |
| `capture-rpd-feb-mar-2013-police-beat-20150906.html` | February and March 2013 (combined post) |
| `capture-rpd-june-2013-police-beat-20150906.html` | June 2013 |
| `capture-rpd-july-2013-police-beat-20150906.html` | July 2013 |
| `capture-rpd-august-2013-police-beat-20150906.html` | August 2013 |
| `capture-rpd-september-2013-police-beat-20150906.html` | September 2013 |
| `capture-rpd-oct-nov-2013-police-beat-20150906.html` | October and November 2013 (combined post) |
| `capture-rpd-december-2013-police-beat-20150906.html` | December 2013 |

**Coverage gap, stated exactly:** there is no separate April 2013 or May 2013 beat among the captures Lane BU obtained, and the February/March and October/November posts are combined. So the held beats cover ten months of 2013 by name (January, February, March, June, July, August, September, October, November, December), with April and May **Not found** as separate posts in the archive Lane BU swept. The mandate's May through October window is therefore met for June through October in full, and May is the one month in that window with no held beat; that gap is stated, not smoothed over. The beats' own site menu also lists a "2008-2012 Crime Stats" page (seen in the captures' navigation); its content was not among Lane BU's downloads and was **Not found** as a held capture in this lane, and is a breadcrumb in Section 10.

**Limits of the beats, as ordered:** the beats are the department's own public summaries of selected calls, written for residents, not incident reports and not a complete calls for service log. Each beat also prints a monthly "Criminal Incidents" tally, which is the department's own count for that month and is the more complete of the two layers; the narrative entries are the incidents the department chose to describe. A narrative absence is not proof an incident did not happen; a tally line is the department's own classification, which can differ from the I-UCR classification of the same incident.

### 4A. Extraction: every burglary, break in, home invasion, robbery, and theft item in the held 2013 beats

Narrative entries (dated, in the beat's own words in substance):

| Date | Beat | Category (this lane, from the beat's own description) | What the beat records |
|---|---|---|---|
| 01/13/13 | January | Theft related recovery, **not a Rochester burglary** | An officer was sent to the 100 block of East Main; a business owner believed he had a stolen gun, which was determined to have been stolen during a burglary from a residence **in Springfield**. Springfield PD was notified. Counted here only to show it was checked and excluded from the Rochester burglary count. |
| 02/13/13 (reported; offense window 02/01 to 02/13) | Feb/Mar | **Burglary, business** | The manager of Frosty Treats reported the business had been burglarized; entry through a window into the garage area; several power tools and a battery charger stolen, value $440. |
| 03/31/13 | Feb/Mar | **Theft (from a residence, no entry described)** | A resident in the 500 block of East Main reported a theft that appears to have occurred while the victim was away from the residence; loss estimated $1,500; investigation ongoing. The beat calls it theft, not burglary, and this lane keeps the beat's label. |
| 06/14/13 | June | **Residential burglary** | Officers responded to a residence on Melody Drive; the victim had attended a funeral that day and returned at about 3:30 p.m. to find a rear bedroom window opened and items moved; $120 cash taken from an envelope; burglary window 11:30 a.m. to 3:30 p.m. the same day. |
| 07/11/13 | July | **Theft (mail)** | Mail found along Oak Hill Road, addresses in the Woodlands Subdivision; the beat states it appears the mail was stolen from various mailboxes. |
| 07/12 to 07/13/13 | July | **Theft (employee, business)** | The manager of the Phillips 66 station reported an employee stealing; evidence indicated a 6 pack of beer stolen on 07/12/13; Matthew Crowder of Springfield was arrested for the alleged theft. |
| 07/25/13 | July | **Homicide (the Lipskis case itself)** | Officers sent to 6 Willimantic at about 9:30 p.m.; female subject down and not breathing, declared to have died at the scene; autopsy later revealed homicide; multi agency investigation, Sheriff's Department stated in the beat as lead agency. Full conflicts analysis is Lane BU, Section 3; not repeated here. No burglary, theft, or anything taken is stated in this entry. |
| 08/07/13 | August | **Burglary from vehicle** | Vehicle parked in the Rochester High School lot; a brick thrown through a window; about $40 taken from the center console. The beat gives the report address as Woodhaven Drive, Springfield, for the victim contact. |
| 09/11/13 (last seen date; reported later in September) | September | **Theft (from a garage; entry not described)** | A resident in the 100 block of Wildrose reported a Stihl chainsaw and a Toro electric hedge trimmer stolen from her garage, last seen 09/11/13, value $400. The beat does not describe unlawful entry, so this lane keeps it as theft, while noting the September tally below carries both a Burglary and a Burglary (Residential) line. |
| 09/29/13 | September | **Theft (from an apartment inside an assisted living center)** | An officer was sent to the Wyndcrest Assisted Living Center; a resident reported numerous pieces of jewelry stolen from her apartment, loss in excess of $3,000; investigation ongoing. The beat calls it a theft report. The victim is a resident of a care facility, not a householder living alone in a house, and no entry by an outsider is described. Recorded here in full because it is the only 2013 beat item involving an older person's residence, and its facts are stated exactly so it is not inflated into something it is not. |
| 11/11/13 | Oct/Nov | **Burglary (apartment; the tally splits it out, see 4B)** | An apartment in the 100 block of East Main was burglarized between 9:40 a.m. and 12:00 p.m.; electronic equipment and video games taken, total $1,500; it appears a rear door had been kicked in. |
| 11/18/13 | Oct/Nov | **Burglary from vehicle (multiple)** | Several calls from Park Forest Hundred Subdivision residents about vehicle burglaries on Allegheny Drive and Roanoke Drive; a garage remote taken from an unlocked car in a drive; sunglasses, a cell phone charger, and other items taken from another unlocked vehicle. |
| 11/19/13 (reported; thefts from August onward) | Oct/Nov | **Theft (inside homes, by a known entrant as described)** | A Maplehurst Drive resident reported $150 cash missing from her residence in August and jewelry later found gone; she had contacted the cleaning service she hired, whose owner reported an employee had stolen items from other homes in Springfield. The beat describes theft by a person with access, not a break in. |
| 12/28/13 | December | **Theft (from a front yard)** | A resident in the 100 block of Roanoke reported a tire swing stolen from her front yard; the rope appears to have been cut; large tractor tire valued at $200 to $300. |
| 12/29/13 | December | **Retail theft** | An officer was sent to the Village Market; a suspect took items from shelves and left without paying; Dalton Jackson of Springfield was arrested for the alleged retail theft. |

**Robbery in the 2013 beats: Not found.** No narrative entry and no tally line for robbery appears in any held beat. **Home invasion in the 2013 beats: Not found.** The word does not appear, and no entry describes an entry into an occupied home with force or threat against a person inside. The June 10, 2013 Merlin Drive entry (a boyfriend pushed his way into a residence during a domestic dispute) was checked and is **not** counted: the beat treats it as a domestic dispute, carries no burglary, home invasion, robbery, or theft charge for it in the tally, and this lane does not reclassify a domestic entry as a break in.

### 4B. The beats' own monthly Criminal Incidents tallies, 2013 (department's own count)

| Month (beat) | Burglary lines as printed | Theft lines as printed | Robbery | Other lines relevant here |
|---|---|---|---|---|
| January | none printed | Theft 1 | none | Stolen gun recovery is a narrative item only (see 4A) |
| February and March (combined) | Burglary 1 | Theft 5 | none | The 1 burglary matches the Frosty Treats narrative |
| June | Residential Burglary 1 | none printed | none | Matches the Melody Drive narrative |
| July | Burglary from Motor Vehicle 1 | Theft 1; Retail Theft 1 | none | Murder 1 (the Lipskis case) |
| August | Burglary from Vehicle 1 | none printed | none | Burglar Alarm calls 4 (calls for service, not offenses) |
| September | Burglary 1; Burglary (Residential) 1 | Theft 1 | none | Two burglary tally lines against the two September narratives in 4A, which the narratives themselves label as garage and apartment thefts; the tally and the narratives classify differently, and both layers are shown |
| October and November (combined) | Burglary 1; Residential Burglary 1 | Theft 2; Identity Theft 1 | none | The apartment burglary and the vehicle burglaries sit behind these lines; the beat does not assign each tally line to a narrative one for one |
| December | none printed | Theft 2; Retail Theft 1 | none | Matches the tire swing and Village Market narratives |

Reading the tally layer as the department's own 2013 count gives, for the ten named months held: burglary lines totaling 1 (Feb/Mar) + 1 residential (June) + 1 from motor vehicle (July) + 1 from vehicle (August) + 2 (September) + 2 (Oct/Nov) = **8 burglary tally entries of all kinds, of which 2 are expressly labeled residential**, and theft lines totaling 1 + 5 + 1 + 1 (retail) + 1 + 2 + 2 + 1 (retail) = **14 theft tally entries**. That tally total (8, including vehicle burglaries) and the I-UCR Index total for Rochester PD 2013 (5 burglaries, Section 2A) **do not match, and both are shown**: the beats count burglary from vehicle as burglary, the Index offense table treats vehicle burglary differently in its burglary line, the beats held here miss April and May entirely, and the hierarchy rule can suppress an Index count. No reconciliation is forced; the two sources count different things over different coverage, and the difference is itself the documented fact.

### 4C. Geography against 6 Willimantic Drive

**Documented (from the beats):** no 2013 beat entry other than the July 25 homicide entry gives Willimantic Drive, and no narrative burglary or theft entry gives an address in the same subdivision street list as the homicide entry. The residential burglary (Melody Drive, June 14) predates the homicide by about six weeks and is a daytime, occupant away, rear window entry with $120 taken, the ordinary daytime burglary pattern. The beats give block level locations only (street name or hundred block), so no distance from 6 Willimantic can be computed from the beats, and none is claimed.

---

## 5. Source 4: Crime Stoppers of Sangamon and Menard Counties, Rochester incidents, 2012 to 2014

**Not found for 2012 to 2014 Rochester burglary, robbery, or break in notices, on the routes stated.** Routes: (1) Lane BU's full Wayback CDX sweep of cashfortips.us (5,920 unique URLs, 73 dated 2013), which found no Lipskis URL in the 2013 set and no Rochester crime notice identified in the 2013 era set; (2) Lane V's full read of the Crime Stoppers Cold Cases archive on December 9, 2026, whose Rochester content is the Lipskis cold case notice itself (dated July 6, 2016, fourth case in the 2016 Enhanced Reward Program, $5,000); (3) this lane's web searches for Crime Stoppers Rochester burglary notices for the era, which returned Rochester notices only from later years.

The later notices are recorded so the negative is not mistaken for "Crime Stoppers never carried Rochester burglaries": a Crime Stoppers Crime of the Week notice dated March 30, 2017, "Burglary in Rochester, Handguns Stolen," concerns a burglary in the 200 block of East Main, Rochester, on March 13, 2017 (**Reported**, cashfortips.us Newsroom and Crime of the Week archive, text only, Section 8), and undated in search text (later archive pages) Rochester PD vehicle burglary notices concern Maplehurst and Woodland Trail subdivisions (September 19, year not stated in the text obtained) and Cardinal Hill Road and Camelot subdivision vehicle thefts and burglaries (July 14 to 15, year not stated in the text obtained). Both are outside 2012 to 2014 on any reading that can be verified from the text obtained, and neither is counted. The 2016 Lipskis notice itself is a homicide notice, not a burglary series notice, and it states no burglary, break in, or theft at 6 Willimantic.

**Conclusion for this source:** Crime Stoppers' archive, as obtained, carries **zero** Rochester burglary, robbery, or home invasion incidents dated 2012 to 2014. That is a statement about the archive obtained, labeled **Not found**, not proof no incident was ever tipped.

---

## 6. Source 5: News reports of Rochester area break ins, 2012 to 2014

**Paywall and archive limit, stated as ordered:** State Journal Register full text for these years was not obtainable by text fetch in this lane or in Rounds 1 to 3 (Lane V, Section 6, item 4), the sj-r.com August 4, 2014 Rochester article Lane BU checked has zero Wayback captures, and no Rochester Times archive was located on the open web. Any Rochester break in reported only in the SJ-R or the Rochester Times in 2012 to 2014 would be missed by these routes, and the negative below carries that limit on its face.

Findings on the routes run (SJ-R headline searches, WCIA, WAND, Capitol City Now, and general web searches combining Rochester, Illinois, with burglary, break in, home invasion, robbery, and elderly, each checked for the Illinois place against the heavy Rochester, New York, Rochester, Minnesota, and Rochester, Washington noise, which was discarded):

1. **No news report of a Rochester, Illinois residential burglary cluster, burglary series, or home invasion in 2012, 2013, or 2014 was found.** **Not found**, routes above.
2. **No news report of any Rochester, Illinois robbery in 2012 to 2014 was found.** **Not found**, routes above. This is consistent with, and does not add to, the I-UCR robbery count of 0 for the village in all three years (Section 2A).
3. **No news report of a break in targeting an elderly Rochester resident in 2012 to 2014 was found.** **Not found**, routes above. The elderly targeted home invasion results the searches returned were all other Rochesters (Washington and New York material), checked and discarded.
4. The Rochester, Illinois crime coverage the searches did return for the era is the Lipskis homicide coverage itself (already in the master report and Lane V) and, outside the window, the January 25, 2016 rural Rochester homicide of Matthew Grady (Sheriff's Office case, attempted robbery during a drug transaction as alleged in a secondary summary; **Reported**, Lane V Section 2B). No 2012 to 2014 Rochester burglary story from WCIA or WAND was returned.

Everything in this section that rests on search text is **TEXT ONLY, NOT CAPTURED** and is registered in Section 8.

---

## 7. The pattern question, answered directly

**Question:** was there a documented cluster of break ins around Rochester in 2012 to 2014, and did any documented incident or series target elderly residents living alone?

**Verdict: No, on the documented record obtained. And no.**

Basis, source by source:

1. **Counts do not show a cluster.** Village burglary (I-UCR, all burglary) runs 2, 5, 4 across 2012, 2013, 2014 on a population of about 3,800; robbery is 0, 0, 0; the Sheriff's surrounding reporting area and the county as a whole **fall** on burglary and robbery across the same three years (Sheriff burglary 286, 234, 170; county burglary 2,043, 1,650, 1,349). A cluster claim would need a rise, a concentration, or a linked series; the documented series shows small, flat village numbers inside a falling county trend. **Documented** (Section 2 files).
2. **The incident level record does not show a cluster either.** The department's own 2013 beats, the only street level source held, record one residential burglary narrative in ten named months (Melody Drive, June 14, daytime, occupant at a funeral, rear window, $120), one business burglary (Frosty Treats, February), one apartment burglary (East Main, November, daytime, door kicked in), and a November night of vehicle burglaries in Park Forest Hundred. These are scattered by month, by type (home, business, apartment, vehicles), by time of day, and by method, and no beat, tally, or source links any two of them as a series. **Documented** (Section 4 captures).
3. **No elderly targeting is documented.** No beat entry, Crime Stoppers notice, I-UCR line, or news report obtained describes a Rochester break in, burglary, robbery, or home invasion in 2012 to 2014 directed at an elderly person or at a person living alone. The one beat item inside an older person's residence (Wyndcrest Assisted Living, September 29, 2013, jewelry theft over $3,000) is recorded by the department as a theft report from a care facility apartment, with no outsider entry described; it is not a break in of a lone householder's home and is not counted as one. At 6 Willimantic itself, the July 25, 2013 beat entry states no burglary, no theft, and nothing taken, and the spine for the investigation records no forced entry found. **Documented as to the beat entry; Not found as to any elderly targeted incident, routes in Sections 4 to 6.**
4. **Comparison with Round 3 Lane V: the two lanes agree, on different evidence.** Lane V tested a different and wider question (elderly woman, living alone, killed at home, unsolved; eight counties; 2008 to 2018) and found exactly one matching case, this one, concluding "no genuine pattern exists; the cases share surface features only." This lane tested the narrower, local, contemporaneous question (robberies, break ins, and burglaries around Rochester, 2012 to 2014) on different paper: ISP I-UCR data files, the FBI agency roster, the department's own Police Beats, the Crime Stoppers archive, and news searches. The lanes **agree** on the conclusion (no documented pattern or series around this case) and **agree** on the one Rochester fact both rest on (the Lipskis case stands alone in its local record; Lane V: the department's only unsolved homicide in public sources; this lane: the village's only murder in the 2013 I-UCR data and the only homicide in the 2013 beats). They **differ** only in scope and in one open item each: Lane V could not obtain FBI or Illinois UCR returns for Rochester at all (its Section 6, item 5) and this lane closes that gap with the ISP datasets, including the documented Rochester absence from the 2012 dataset; and this lane surfaces one data flag Lane V did not have, the Rochester PD Murder14 = 1 line in the 2014 dataset (Section 2A, item 2), which is unexplained on the public paper and does not change either lane's pattern conclusion, because it is a count in a state dataset, not a documented second case, and no source in either lane documents a second Rochester homicide. Neither lane links the Lipskis case to any burglary, any series, or any other case, and nothing in this lane gives Terry a documented "break ins were happening around her" context to publish: the honest context is the opposite, a low, flat village burglary count in a falling county trend, with one ordinary daytime residential burglary six weeks before the homicide and nothing in the record connecting it to Willimantic Drive.

---

## 8. TEXT ONLY, NOT CAPTURED register

The following were obtained by text fetch or search text only. Under the capture standard they are **not proof**, are never presented as proof in this report, and are listed with exact URLs as obtained. (Search session URLs are the browser.search result pages; the underlying result URLs are given verbatim where the search returned them.)

| # | Item | Exact URL as obtained | Used for |
|---|---|---|---|
| 1 | ISP Crime in Illinois 2012 landing page (contents and dataset links) | https://isp.illinois.gov/CrimeReporting/Cii2012 | Locating the held xlsx files in Section 2; the datasets themselves are held, this page is not |
| 2 | ISP Crime in Illinois 2013 Preface PDF, text fetch | https://web-akamai.isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii13/cii13_Preface.pdf | Publication identity and contents only; the 2013 Section I PDF is held |
| 3 | Crime Stoppers, "Burglary in Rochester, Handguns Stolen," Crime of the Week, March 30, 2017 (2017 incident, outside window) | https://www.cashfortips.us/Archives/Crime-of-the-Week/pager/208603/page/44 | Section 5, later notice context only |
| 4 | Crime Stoppers Newsroom page carrying the same March 30, 2017 Rochester notice | https://www.cashfortips.us/Newsroom/pager/224577/page/89/170/19?category=general-news | Section 5 |
| 5 | Crime Stoppers Crime of the Week archive pages carrying the undated in text Rochester PD vehicle burglary notices (Maplehurst and Woodland Trail; Cardinal Hill Road and Camelot) | https://www.cashfortips.us/Archives/Crime-of-the-Week/pager/21255/page/16?pager=26847,7260 | Section 5, stated as year not verified from text |
| 6 | Capitol City Now index pages carrying the headline "Burglary at a home in Rochester is the Crime Stoppers Crime of the Week" (the 2017 notice, syndicated) | https://capitolcitynow.com/saga_market_stations/76/page/785/ | Section 5 headline corroboration only |
| 7 | StateRecords.org Sangamon County page (secondary presentation of ISP figures, 2013 comparison figures in text) | https://illinois.staterecords.org/sangamon | Search lead only; no number from it is used in any table |
| 8 | Property Crime Trends, Sangamon County Sheriff's Office agency page (secondary presentation of FBI data, later years) | https://propertycrimetrends.com/agencies/illinois/sangamon-county-sheriff-s-office/ | Search lead only; no number used |
| 9 | CrimeByPostcode, Rochester police area, Illinois page (secondary presentation of FBI CDE data) | https://crimebypostcode.co.uk/crime/united-states/illinois/rochester-police-area | Search lead only; no number used |
| 10 | FBI NIBRS data tables pages, 2012 and 2013 (methodology and hierarchy rule note) | https://ucr.fbi.gov/nibrs/2013/data-tables/ and https://ucr.fbi.gov/nibrs/2012/data-tables | Section 1 limits (hierarchy rule) only |

Blocked or failed captures, recorded and moved on from, as ordered: FBI CDE summarized and SRS agency endpoints for ORIs IL0840900 and IL0840000, 2012 to 2014 (CDE "Not Found" responses, December 9, 2026); FBI CIUS Table 8 Illinois xls files for 2012, 2013, 2014 from ucr.fbi.gov (HTML error pages returned, files deleted, not held); SJ-R full text 2012 to 2014 (paywall, Section 6).

---

## 9. Evidence inventory (held in `evidence/` beside this report)

Capture and download date for every item: December 9, 2026 (CST), except the Police Beat captures, whose Wayback capture date is September 6, 2015 and whose Lane BU download date was December 9, 2026; they are held here as unchanged copies of Lane BU's evidence files, which are the originals.

| File | What it is | Source |
|---|---|---|
| `isp-cii-2012-2011-index-crime.xlsx` | ISP Crime in Illinois 2012, Index Crime Offense and Drug Arrest dataset | https://isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii12/ds/Internet_Crime_12_11.xlsx |
| `isp-cii-2013-2012-index-crime.xlsx` | ISP Crime in Illinois 2013, Index Crime Offenses dataset | https://isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii13/ds/IndexCrimeOffenses_Data_13_12.xlsx |
| `isp-cii-2014-2013-index-crime.xlsx` | ISP Crime in Illinois 2014, Index Crime and Drug Arrest dataset | https://isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii14/ds/IndexCrimeDrugArrestData_14_13.xlsx |
| `isp-cii-2013-sectionI.pdf` | ISP Crime in Illinois 2013, Section I printed tables (County Totals, Sheriff's Offices, Police Departments) | https://isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii13/cii13_SectionI_Pg11_to_188.pdf |
| `isp-cii-2012-datalayout.pdf` | ISP Index Crime and Drug Arrest Data Record Layout (field definitions) | https://isp.illinois.gov/StaticFiles/docs/CrimeReporting/cii/cii12/ds/IndexOffenses_DrugArrests_DataLayout_12_11.pdf |
| `fbi-cde-agency-list-IL-DEMO.json` | FBI Crime Data Explorer, agency list for Illinois (ORI identification for Rochester PD, IL0840900, and Sangamon Co SO, IL0840000) | https://api.usa.gov/crime/fbi/cde/agency/byStateAbbr/IL |
| `capture-rpd-january-2013-police-beat-20150906.html` | Rochester PD Police Beat, January 2013 | rochesterilpolice.com, Wayback capture September 6, 2015 (via Lane BU) |
| `capture-rpd-feb-mar-2013-police-beat-20150906.html` | Police Beat, February and March 2013 | same |
| `capture-rpd-june-2013-police-beat-20150906.html` | Police Beat, June 2013 | same |
| `capture-rpd-july-2013-police-beat-20150906.html` | Police Beat, July 2013 (6 Willimantic entry) | same |
| `capture-rpd-august-2013-police-beat-20150906.html` | Police Beat, August 2013 | same |
| `capture-rpd-september-2013-police-beat-20150906.html` | Police Beat, September 2013 | same |
| `capture-rpd-oct-nov-2013-police-beat-20150906.html` | Police Beat, October and November 2013 | same |
| `capture-rpd-december-2013-police-beat-20150906.html` | Police Beat, December 2013 | same |

Attempted CDE offense endpoints (all returned CDE "Not Found," not held as evidence): `https://api.usa.gov/crime/fbi/cde/summarized/agency/IL0840900` and `/IL0840000` with 2012, 2013, and 2014 date ranges, and `https://api.usa.gov/crime/fbi/cde/srs/agency/IL0840900/burglary?from=2012&to=2014`.

---

## 10. Breadcrumb leads

1. **The "2008-2012 Crime Stats" page on rochesterilpolice.com.** Every held beat's navigation lists it. If a Wayback capture of that page exists, it is the department's own pre 2013 UCR summary and would give a Rochester baseline for 2008 to 2012 directly from the department, including any residential split the Index table lacks. Route: Wayback CDX on rochesterilpolice.com for the crime stats URL, then download.
2. **April and May 2013 Police Beats.** No separate posts were among Lane BU's captures. Route: requery the Wayback CDX for rochesterilpolice.com Police Beat URLs with 2013 dates and check for April or May slugs under different titles; if they exist, the 2013 extraction in Section 4 becomes a full year.
3. **2012 and 2014 Police Beats.** This lane extracted 2013 only, as mandated (May to October in full, full year as reachable). The same site published beats in other years; 2012 and 2014 beats, if captured, would give incident level Rochester counts for the other two years to set beside the I-UCR 2 and 4 burglary totals.
4. **The Rochester PD Murder14 = 1 line** in the ISP 2014 dataset (Section 2A, item 2). A records question, not a web question: the village's 2014 annual report or the ISP I-UCR verification correspondence would show whether it is a carryover or a real second case. No public source obtained documents a second case.
5. **Printed FBI CIUS Table 8, Illinois, 2012 to 2014** (by city for Rochester; by county for the Sheriff), in a library or live browser session, to close the FBI side of Section 3 with held pages and check it against the ISP figures, including whether the FBI table, like the ISP 2012 dataset, carries no Rochester row for 2012.
6. **SJ-R and Rochester Times, 2012 to 2014**, via NewsBank, library microfilm, or the Rochester Public Library back file: the only route that can harden the Section 6 news negative.
7. **Sangamon County Sheriff incident geography.** The Sheriff's I-UCR totals cannot be split by community from public data. Any Rochester area (outside village limits) split for 2012 to 2014 is a Sheriff's Office records question and belongs in the records roadmap, not in a web lane.

Nothing in this lane was sent anywhere. No FOIA was drafted by this lane. No person was contacted.
