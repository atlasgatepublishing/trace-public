# Lane CH: The Other Indexes

## Round 12, The Back Rooms: the core query set run against indexes earlier rounds did not use, and an honest account of which of those indexes could not actually be reached

Atlas Gate Publishing investigation, Henton and Lipskis
Round 12, Lane CH
Prepared December 9, 2026
Status: Internal research document. Not for publication in this form.
Basis: Public web search (browser.search) and page text fetch (browser.open) only. No live browser was used or operated. Nothing was sent to anyone. No account was created and nothing was purchased. No FOIA was sent, drafted, or requested by this lane.
Background read before querying, as tasked: Round 5 Lane AN (search archaeology, name variants) and Round 10 Lane CB (novelty ledger, corpus C-001 to C-110, about 45 distinct publications), plus Lane A case fact sheet for the case's distinctive phrases. The tipster material was not read, named, or quoted by this lane, per the standing DO NOT PUBLISH rule.

### How to read this file

Labels, applied to every item:

* **Documented:** an official record, an agency or quasi official public notice, or a primary document, read in an earlier lane or in this lane.
* **Reported:** a named news source, a named directory or republication source, or a published statement by a named member of the public.
* **Alleged in a source:** a source asserts it and no record obtained confirms it. Commercial people search and property aggregator data sits in this class by default in this investigation.
* **Not found:** searched for in this lane and not located. A search result, not proof a thing does not exist.

Relevant result means a returned result that is actually about Norma J. Lipskis, the Rochester, Illinois case, Andrew J. Henton in Rochester or Sangamon County, Tim Sommer or Sommers in connection with the case, Kaleb (Caleb) Johnson, Justin Harris, or Matthew Marass, each in connection with the records this investigation already justifies. A query can return many results and still score zero relevant results. Both facts are logged.

No statement in this file says or implies that any named person committed or was involved in the killing of Norma J. Lipskis. No source found in this lane, or in any earlier lane, connects Andrew J. Henton to the case, and no public source in the corpus names any person as a suspect. Public talk about named private individuals is carried in this file as links and generic descriptors only, never restated as assertions, per the defamation discipline in the tasking.

No em dashes or en dashes are used as punctuation in this file, per house rule.

---

## 1. Headline finding, stated plainly first

**The named engines could not actually be queried.** This lane's tools are browser.search, a single opaque search backend that does not identify which index it draws on, and browser.open, a page text fetch that accepts only URLs returned by a tool or supplied in the task. There is no tool in this lane that submits a query to Bing, DuckDuckGo, Brave, Mojeek, Yandex, or Google Books as a distinct engine, and constructing a results URL for one of those engines would be inventing a URL, which the tooling rules and the tasking both forbid. Section 2 logs each named engine as NOT ACTUALLY QUERIED, says exactly why, and describes the legitimate proxy work done instead. Any report from this lane claiming Bing, Brave, Mojeek, or Yandex coverage would be false, and this lane does not claim it.

**What was run:** the full core query set, 20 queries, through browser.search on December 9, 2026, covering every family the tasking named: Lane AN's Lipskis variants (Lipskis, Liskis, Lipskus, Lipski), Willimantic in Drive and Road forms, "6 Willimantic," "Petticoat Junction" Rochester, Tim Sommer and Tim Sommers, Kaleb Johnson and Caleb Johnson, Justin Harris, Andrew Henton, Marass, the Crime Stoppers notice title and wording, the "lead agency conducting the investigation" phrase, the blunt force wording, the $5,000 reward wording, and the episode titles ("Cold case of murder reopened," "# 55 Norma Lipskis," "Found Dead in Her Home, Initially Called a Fall"). Date bounded and site bounded variants were run where the backend accepts them (Q18, Q19); the backend returned results without confirming that the bounds were honored, and that limit is logged with those rows.

**Yield:** No new case source. Every relevant result was already in Lane CB's corpus, already held elsewhere in the investigation, or a false positive. Two items are new to the investigation and are captured in evidence, both with zero case value:

1. **FamilyTreeNow people records page carrying a Norma Lipskis entry** (new aggregator, stale age 91, no case information). Evidence 01.
2. **LETAC course pages pairing Deputy Matt Marass and Sgt. Andrew Henton as Spearpoint Tactics instructors** (September 23, 2026, and a February 24, 2027 listing). Not a case source; it extends corpus C-110, which covers only the Spearpoint entity record. Evidence 05.

One search result that looked new on its face, a December 9, 2026 Facebook reel series about a "Norma," was opened, read, and ruled a **false positive**: it concerns a property on Marine Road in Troy, Illinois, not Willimantic in Rochester, and its CCTV and bodycam framing has no counterpart in any held Lipskis source. Evidence 02.

---

## 2. Engine by engine coverage table

Engine means the index named in the tasking. Status is this lane's actual coverage, not the coverage the tasking hoped for. Every row carries the same tool limit: browser.search is one backend of unstated identity, and browser.open cannot be aimed at an engine results page without a returned URL.

| Engine or service named | Actually queried? | What was done instead, exactly | Yield attributable to that engine |
|---|---|---|---|
| Bing | **No. Not found as a reachable tool route.** | Q19, the query `Bing search "Norma Lipskis"`, was run through browser.search as a test of whether any Bing branded or Bing surfaced result page would be returned. None was. The results returned were the ordinary held set (Legacy, Crime Stoppers, WCIA, Housecreep, UnMask). No Bing results page was opened, because no tool returned one. | None. No result in this lane is a Bing result, and none is claimed as one. |
| DuckDuckGo | **No.** | Q20, a combined engine name query (`DuckDuckGo Brave Mojeek Yandex "Norma Lipskis"`), was run through browser.search. It returned the ordinary held set only. No DuckDuckGo results page (html or lite) was returned by any tool, so none was fetched. | None claimed. |
| Brave Search | **No.** | Same Q20 test as above. No Brave results page was returned by any tool. | None claimed. |
| Mojeek | **No.** | Same Q20 test as above. No Mojeek results page was returned by any tool. Mojeek is the one named engine with a genuinely independent index, which makes this gap the most material one in the table; it remains open as a breadcrumb in Section 7. | None claimed. |
| Yandex | **No.** | Same Q20 test as above. No Yandex results page was returned by any tool. | None claimed. |
| Google Books | **No, not as Google Books.** | Q17 (`site:books.google.com Norma Lipskis Rochester`) returned **no results at all** from browser.search. Q21 in substance, run as `Google Books "Lipskis" Rochester Illinois`, returned no book about this case or this victim; its only book results were an unrelated orthodontics book by two unrelated authors sharing the surname Lipskis (Edmund and Lynn Lipskis, *Breathe, Sleep, Live, Smile*, 2019), which is not about Norma Lipskis and is logged as a false positive in Section 4. A genuine Google Books full text and snippet search for the victim's name was not performed, because no tool route to it exists in this lane. | Scoped negative only: no Google Books item for Norma Lipskis was returned by the proxy queries. Label: **Not found** on those terms, not a Google Books negative. |
| Public newspaper snippet services (Newspapers.com, GenealogyBank, NewsBank, Chronicling America class) | **No direct snippet service was queried.** | Q18 (`"Norma Lipskis" newspapers.com OR genealogybank OR newsbank snippet`) was run through browser.search. It returned no snippet service page for this victim at all; every relevant result was a held source (Crime Stoppers, Legacy, WCIA, Housecreep) plus the FamilyTreeNow aggregator page captured as Evidence 01. Lane AD already established in earlier rounds that the definitive NewsBank article level search for this victim has never been run by any lane; this lane does not change that, and says so. | None. The newspaper snippet route remains unrun, exactly as Lane AD left it. It is a breadcrumb in Section 7, not a negative. |
| browser.search (the backend actually used) | **Yes.** This is the only index this lane queried. | All 20 core queries, Q1 to Q20 in Section 3, run December 9, 2026. Five returned pages were opened and read in full with browser.open and captured in evidence. | The whole yield of this lane, Sections 3 to 5. Every negative in Section 6 is a negative of this backend only. |

Bottom line of the table: the "other indexes" mandate could not be executed as written with the tools this lane holds. What this lane delivers instead is (a) the full core set run once more, carefully, on the one backend available, tested line by line against the novelty ledger, and (b) an exact, engine by engine statement of what remains unqueried, so a lane with a live browser or a library account can close those routes without redoing this work.

---

## 3. The query log

Tool for every row: browser.search, run December 9, 2026. Rank is the result's position in the returned list for that query (0 based, as the tool numbers them). Date shown is the date the result itself displayed (publication, posting, or crawl information as returned); "no date shown" means the result carried none. Snippets are summarized in this lane's words, not copied at length. Corpus means Lane CB, C-001 to C-110.

### Q1. `Norma Lipskis Rochester Illinois murder`

Returned 16 results. Relevant: 10, all held. New: 1 false positive (rank 7, ruled in Section 4).

| Rank | Title | URL | Snippet substance | Date shown | In corpus? |
|---|---|---|---|---|---|
| 0 | Posts (WCIA WordPress API) | https://digital-release.wcia.com/wp-json/wp/v2/posts/127914 | WCIA text: July 25, 2013, about 9:40 p.m., Willimantic Drive, Rochester; 70 year old found dead on bathroom floor; head injuries from blunt force trauma; weapon never determined | No publication date in snippet; crawl 255 days ago | Yes, C-014 (WCIA article; this URL form was Lane AN item N2) |
| 1 | 6 Willimantic, Rochester, IL, US, Housecreep | https://www.housecreep.com/ee/6-willimantic-rochester-il-62563-us | Reproduces the Crime Stoppers notice word for word; links the August 4, 2014 SJ-R article | Incident date July 25, 2013 | Yes, C-008 |
| 2 | Seeking information about 2013 death of Norma Lipskis, Crime Stoppers | https://www.cashfortips.us/Newsroom/seeking-information-about-2013-death-of-norma-lipskis | Full notice: 9:38 p.m. response, 6 Willimantic, homicide determination July 29, 2013, $5,000 reward, tip deadline September 30, 2016 | Incident July 25, 2013 | Yes, C-001 to C-003 |
| 3 | Cash For Tips, Archives, Cold Cases | https://www.cashfortips.us/Archives/Cold-Cases | Archive page carrying the same notice | Incident July 25, 2013 | Yes, C-006 |
| 4 | Cold case of murder reopened, WCIA staging | https://digital-stage.wcia.com/news/cold-case-of-murder-reopened/amp/ | Same WCIA article as rank 0 | June 29, 2016 (held dating) | Yes, C-014 |
| 5, 6 | Two other Crime Stoppers archive pages carrying the Lipskis notice in their page text | https://www.cashfortips.us/Archives/Cold-Cases/information-sought-in-two-shootings and https://www.cashfortips.us/Archives/Cold-Cases/information-sought-in-2007-shooting-alfred-w-dixon | Peer case pages whose fetched text includes the Lipskis notice | No new date | Yes, C-001 to C-006, C-084 to C-086 in substance |
| 7 | Facebook post by Wetmercra Grockvangfar | https://www.facebook.com/reel/29359611603706338/ | Part 7 of a true crime video series about a "Norma," CCTV framing, Marine Road, Troy, IL | Posted 2026-12-09 (December 9, 2026) | **No. Opened and ruled FALSE POSITIVE, Section 4, Evidence 02** |
| 8 to 15 | Notorious Escapades podcast pages, Spotify for Creators (8 URL forms) | podcasters.spotify.com and creators.spotify.com episode and show pages | Each carries the listing: "# 55 Norma Lipskis. I sit down with Chief Tim Sommers who was first on scene for Norma's case." | Feb 02, 2025, 58:09 | Yes, C-028 |

### Q2. `"6 Willimantic" Rochester Illinois Lipskis`

Returned 13 results. Relevant: 10. New to the investigation: 1 aggregator page (rank 7 in the returned list, FamilyTreeNow, counted with Q18 below as one item). Held property items at ranks 9, 11, 12.

| Rank | Title | URL | Snippet substance | Date shown | In corpus? |
|---|---|---|---|---|---|
| 0 | Program initiated to help resolve unsolved homicide cases, Crime Stoppers | https://www.cashfortips.us/Archives/Cold-Cases/program-initiated-to-help-resolve-unsolved-homicide-cases | Program notice plus the Lipskis notice text | Program to September 21, 2016 | Yes, C-004 |
| 1 | Norma Lipskis (1 public record), UnMask | https://unmask.com/Norma-Lipskis/ | Aggregator profile: address history including 6 Willimantic Road; age about 91 | No date shown; crawl 8 days ago | Not a C item; held as Lane AN item N1, read in full there. **Alleged in a source** |
| 2, 3, 4, 5 | Crime Stoppers notice and archive pages (same set as Q1) | cashfortips.us URLs as in Q1 | Same notice text | July 25, 2013 | Yes, C-001 to C-006 |
| 6 | 6 Willimantic, Housecreep | https://www.housecreep.com/ee/6-willimantic-rochester-il-62563-us | Same republication as Q1 rank 1 | July 25, 2013 | Yes, C-008 |
| 7 | 3930 Walnut St N in Springfield, Illinois, FamilyTreeNow | https://www.familytreenow.com/records/people/address/3930-walnut-st-n_springfield-il-62707 | People records page carrying Norma Lipskis and Eugene Lipskis entries with Rochester and Springfield addresses | No date shown; crawl 141 days ago | **No. NEW, captured, Evidence 01. Alleged in a source** |
| 8 | Willimantic Rd, Rochester, IL, Ownerly | https://www.ownerly.com/il/rochester/willimantic-rd-home-details? | Street level property data, including 6 Willimantic Rd, last sale price $139K, parcel number shown | No date shown | Street data held in Lane Z; not a case source |
| 9, 11, 12 | Sangamon County Recorder items, Sangamon Sun | sangamonsun.com Recorder listing URLs (verbatim in Evidence 03) | 6 Willimantic Road purchased by Amanda Broyles; sellers Ashley R. Flemming and Richard A. Baker | Sale items dated October 12, 2021 in the listing | **Not a C item; held in the investigation (Lane K, Lane AS AS-12). Captured, Evidence 03. Reported** |

### Q3. `"Norma Lipskis" blunt force trauma`

Returned 13 results. Relevant: 11, all held. The blunt force wording exists in exactly one held source family, WCIA, and its republications.

Key rows: rank 0, WCIA WordPress API post (C-014); rank 2, Apple Podcasts, "# 55 Norma Lipskis," description naming Chief Tim Sommers, published 2025-02-02 (C-028); rank 4, WCIA staging article (C-014); rank 5, Springfield Unsolved reel, Prez A. Dent, posted 2026-07-21, caption "Found Dead in Her Home, Initially Called a Fall" (C-073); ranks 1, 6, 7, 8, 10, Crime Stoppers pages (C-001 to C-006); rank 3, Housecreep (C-008); ranks 9, 11, Spotify podcast pages (C-028). Rank 12 was an unrelated 1984 Oklahoma case (Lumpkin v. State) matched on the words Norma and blunt; false positive, not logged as a hit.

### Q4. `"Seeking information about 2013 death of Norma Lipskis" Crime Stoppers`

Returned 6 results, all Crime Stoppers pages or the Housecreep republication, all held: ranks 0 and 3 to 5, program and archive pages (C-004, C-006, C-084, C-085 in substance); rank 1, a peer case page carrying the notice; rank 2, Housecreep (C-008). No third party republication of the notice under its exact title was returned beyond Housecreep. Label for the negative: **Not found** for any further republication, on this backend.

### Q5. `"Petticoat Junction" Rochester Illinois Lipskis`

Returned 13 results. Relevant: 3, all held. Rank 0, Norma Lipskis obituary, Legacy (C-017, with guest book entries C-019, C-021); rank 1, Eugene Lipskis obituary, Legacy (C-018, C-026); rank 2, the same Norma obituary in a second URL form (C-017). All other results were the 1960s television sitcom, a Glen Carbon, Illinois street of the same name, or unrelated material. No menu, advertisement, business listing, photograph page, or local history page for the Rochester Station restaurant was returned. This confirms Lane AN Family 3 on a second sweep. Label: **Not found** for any independent restaurant source.

### Q6. `"Norma Lipskis" "lead agency" investigation`

Returned 10 results. Relevant: 1, held. Rank 1, Springfield Unsolved reel (C-073). Rank 0, a Facebook post by a poster named Erika Woods, posted 2026-07-20, whose summary speculates in generic terms about a person named Norma, a team, and which law enforcement agency received documents from them. It names no surname, no place, and no case, and nothing in the returned summary ties it to Rochester or to Lipskis. This lane does not adopt it as a case source and does not restate its speculation; it is logged here, as a link and a generic descriptor only, so the match is on record: https://www.facebook.com/shopwithwoe/posts/pfbid02gsQ3fMvwYsG6neAGyWd1ZsSUYsTnFsQ1ogUp65eydKGNCWQCxHufzDUkFUgdjDGil. All other results were unrelated.

Finding on the phrase itself: **no source returned uses the words "lead agency" for this case**, which matches Lane A Section 4 exactly ("No source obtained in this lane uses the words 'lead agency' for this case"). The phrase "lead agency conducting the investigation" produces no case source on this backend. Label: **Not found**.

### Q7. `"Lipskis" "$5,000 reward" Crime Stoppers Sangamon`

Returned 8 results. Relevant: 3, all held. Rank 0, WCIA staging article, reward line included (C-014); rank 1, Crime Stoppers program page (C-004, with the Lipskis notice at C-001 to C-003); rank 2, WCIA WordPress API post (C-014). Ranks 3 to 7 were other counties' Crime Stoppers material (Toledo, Atlanta, Champaign County), none about this case. The reward wording retrieves only the two held source families. Label: **Not found** for any third reward source.

### Q8. `"Cold case of murder reopened" WCIA Lipskis`

Returned 8 results. Relevant: 1, held. Rank 0, WCIA WordPress API post, dated in the returned text 2016-06-29 (C-014). All other results were other states' cold cases. The episode title, which is the WCIA headline, retrieves that article and nothing else about this case. Label: **Not found** for any second item under this title.

### Q9. `Norma Liskis Lipskus Lipski Illinois Rochester`

Returned 11 results. Relevant: 1, held, matched on the correct spelling only. Rank 0, Springfield Unsolved reel (C-073). Every other result was an unrelated person or place (a sculptor named Donald Lipski, a Winifred Lipski obituary in Rochester, Minnesota, Rochester, Michigan material, Illinois school sports). This confirms Lane AN Family 1 on a second sweep: the misspellings Liskis, Lipskus, and Lipski index no case source. Label: **Not found** for all three misspellings as index terms.

### Q10. `Willimantic Drive Rochester Illinois homicide 2013`

Returned 11 results. Relevant: 4, all held. Rank 0, WCIA staging article (C-014); rank 1, WCIA WordPress API post (C-014); rank 2, Springfield Leaks Facebook post, posted 2025-02-06, caption quoting the podcast sit down with Chief Tim Sommers, with a comment summary carrying condolences, personal memories of the victim, and tags of a national podcast (C-069, with comment material in the C-080 family); rank 3, Midwest Crime Ledger Facebook post, posted 2026-10-25, caption "Do you know something about the murder of Norma Lipskis?" (C-074). Ranks 4 to 10 were Rochester, New York and Rochester, Minnesota homicides and unrelated Illinois material. No agency cold case page and no second Rochester, Illinois homicide was returned.

### Q11. `Tim Sommer Sommers Lipskis Rochester police chief podcast`

Returned 15 results. Relevant to the case: 1, held in the investigation but **not a Lane CB C item**. Rank 2, Village of Rochester Board minutes, February 10, 2025, http://rochester.illinois.gov/files/manual/2262/02102025 Board Minutes.pdf, chief's report item: "Cold Justice called and asked Chief Sommer to do a podcast recently. With full collaboration, they provide help with various partnering agencies. 3 Crimestopper tips have come in since he was on the podcast." That item was found and read in full in Round 5 Lane AM and is held there with its cautions (a clerk's summary, not a verbatim quote; the case connection is by date and context). It is the only chief era paper on the case beyond the podcast itself, and Lane CB's corpus does not carry it as a C item, so it is registered in Section 4 as a corpus gap, not as a new discovery. Other relevant to the people, not the case: rank 1, Village Police Department page naming Chief Tim Sommer (held, Lane A and Lane P in substance); rank 8, Springfield Business Journal Forty Under 40 profile of Tim Sommer (held, Lane O in substance); rank 7, South County Publications Rochester Times category page carrying a May 13 village board item about Chief Sommer (no case content in the returned text). No result pairs either surname spelling with Lipskis outside the podcast listings and the held social posts, confirming Lane AN Family 5. Label: **Not found** for any new Sommer or Sommers pairing.

### Q12. `Kaleb Johnson Caleb Johnson Rochester Illinois Lipskis Willimantic`

Returned 11 results. Relevant: 1, held in substance. Rank 1, GovSalaries, "Kaleb Johnson D," Village of Rochester employment 2015 to 2021, 2018 salary $64,813 (the payroll republication family held at C-107 in substance; this URL form is a republication page, not a new fact). No result connects Kaleb Johnson or Caleb Johnson to the Lipskis case, to Willimantic, or to the night of July 25, 2013, beyond the podcast's own account, which is already held at C-030 (Sommer naming his trainee) and C-089 (ILETSB record). Every other result was an unrelated athlete or student of the same name. Label: **Not found** for any Johnson case source beyond the held items. No public talk accusation against this named person was returned by this query, and none is restated here.

### Q13. `Justin Harris detective Rochester Illinois Lipskis`

Returned 13 results. Relevant: 2, both held. Rank 0, Village of Rochester Board minutes, November 8, 2021, salary adjustment for Detective Justin Harris (C-107 in substance; the minutes set was read in full in Lane P). Rank 6, Midwest Crime Ledger post (C-074), matched on Lipskis, carrying no Harris content. No result connects Justin Harris to the Lipskis case beyond the podcast account already held at C-044, C-049, C-050, and C-063. Label: **Not found** for any second Harris case source, confirming Lane AN Family 6.

### Q14. `Andrew Henton Rochester Illinois police 2013 Lipskis`

Returned 11 results. Relevant to Henton's record: 6, all held in substance. None connects him to the Lipskis case.

| Rank | Title | URL | Snippet substance | Date shown | In corpus? |
|---|---|---|---|---|---|
| 0 | Spearpoint Tactics | https://spearpoint.us/ | His own team biography: law enforcement career began in 2013; Lieutenant, Sangamon County Sheriff's Office, Patrol Division; Tactical Response Unit Commander | No date shown | Yes, C-091 in substance (biography); the current rank and assignment wording is the live page form |
| 1 | Facebook post by Teah L Baskin | https://www.facebook.com/teah.mays.37/posts/pfbid02P43n5qWcbeaKJcoDqrw8cUkDWoQ6zxQXaVquUmJT6frDauqhzUQ2ESokfivwKgpBl | Screenshot description of the Brady list page for Andrew James Henton, Rochester Police Department affiliation | Posted 2026-10-01 | Yes, held at C-105 in substance (the underlying profile) |
| 2 | Find Andrew Henton, the-toast.net | https://the-toast.net/people/andrew-henton/ | People search aggregator listing for Andrew J Henton, Rochester, IL. Contact and address data on the page are not reproduced in this report. | No date shown | Aggregator class held, Lane B. **Alleged in a source** |
| 3 | ILRB decision S-CA-16-133 | https://ilrb.illinois.gov/content/dam/soi/en/web/ilrb/decisions/decisionorders/documents/s-ca-16-133rdo.pdf | 2016 labor board decision listing Deputy Andrew Henton among Tactical Response Unit members who testified | Decision era 2016 | Held in substance in earlier Henton lanes; not a case source |
| 5 | Sheriff's deputy receives multiple citations, Illinois Times | https://www.illinoistimes.com/news/sheriffs-deputy-receives-multiple-citations/ | Article about another deputy; one passage covers the September 24, 2026 Henton citation and no discipline outcome | Published November 24, 2026 | Yes, C-102. Opened, read in full, and captured, Evidence 04 |
| 6, 7 | Modern High Risk Traffic Stops, LETAC (two pages) | https://letac.org/event/1070/modern-high-risk-traffic-stops and the February 24, 2027 listing | Spearpoint Tactics LLC instructors Deputy Matt Marass and Sgt. Andrew Henton, Rochester Fire Department | Course dates September 23, 2026 and February 24, 2027 | **No. NEW to the corpus, captured, Evidence 05. Documented (course listing)** |
| 9, 10 | Digest and syndication republications of the dashcam story | https://news.sandhu.ltd/stories/sheriffs-office-releases-dashcam-of-deputy-striking-pedestrian and a Native Teams Agency story page | Paraphrase republications of the October 2026 Illinois Times and county reporting | Digest dated October 4, 2026 | Republication family held, Lane AF and Lane AS; C-101, C-102 in substance |

### Q15. `Matthew Marass Spearpoint Tactics Rochester Illinois Henton`

Returned 8 results. Relevant: 5, all either held in substance or the LETAC item already registered at Q14. Rank 2, Spearpoint Tactics team page: Matt Marass biography (career began 2012; Sergeant, Sangamon County Sheriff's Office, Training Coordinator) and Andrew Henton biography as at Q14 rank 0 (C-091 in substance). Ranks 0, 1, 3, LETAC course pages (Evidence 05). Rank 4, Sangamon County Sheriff's Office Facebook post, Employee of the Month spotlight for Deputy Matt Marass, posted 2025-01-31, a biographical summary with no case content (held in substance in the Marass lanes; not a C item). Rank 5, a Sheriff's Office promotions post, posted 2026-01-27, naming Matthew Marass among those congratulated (no case content). No result connects Marass to the Lipskis case, and none was expected on the held record: his corpus footprint is the Spearpoint entity record, C-110. Label: **Not found** for any Marass case source.

### Q16. `site:sj-r.com "Norma Lipskis" police pursuing leads Rochester`

**No results found.** The backend returned an empty result set for the site bounded form. The SJ-R article itself (August 4, 2014) remains held only as headline and opening lines, C-013, reached through the Housecreep link and search text in earlier rounds. This empty return is a backend behavior, not evidence about sj-r.com's own index. Label: **Not found** on this backend, scoped in Section 6.

### Q17. `site:books.google.com Norma Lipskis Rochester`

**No results found.** See the Google Books row in Section 2. Label: **Not found** on this backend; no Google Books coverage is claimed.

### Q18. `"Norma Lipskis" newspapers.com OR genealogybank OR newsbank snippet`

Returned 12 results. Relevant: 10, of which 9 held and 1 new. Held: Crime Stoppers pages (C-001 to C-006), Legacy obituary in three URL forms including the short death notice of July 29, 2013 (C-012, C-017), the Legacy surname index page at https://www.legacy.com/obituaries/name/lipskis?cobrand=chicagotribune (a new URL form of the held obituary set, carrying "8 Obituaries" for the surname; no new obituary), WCIA (C-014), Housecreep (C-008). New: rank 11, FamilyTreeNow (Evidence 01), already registered at Q2. **No snippet service page of any kind was returned.** Label: **Not found** for Newspapers.com, GenealogyBank, and NewsBank snippet coverage, on this backend only.

### Q19. `"Norma Lipskis" 2013 2014 2015 2016 after:2013-01-01 before:2017-01-01`

Returned 11 results, all held: Legacy obituary and death notice (C-012, C-017), Legacy surname index, Crime Stoppers archive and peer pages (C-001 to C-006, C-084, C-085), WCIA WordPress API post (C-014). The backend returned items without confirming the date operators were applied, and one returned item (the standing archive page) is undated, so this lane does **not** claim a true date bounded result set. Within what was returned, nothing dated 2013 to 2016 appears that the corpus lacks. Label: **Not found** for any additional 2013 to 2016 item, scoped to what this backend returned.

### Q20. Engine name tests, two queries

(a) `Bing search "Norma Lipskis"`: returned 11 results, all held (Legacy, Crime Stoppers, FamilyTreeNow, WCIA, Housecreep, UnMask in substance). No Bing page was returned or fetched.
(b) `DuckDuckGo Brave Mojeek Yandex "Norma Lipskis"`: returned 12 results, all held Crime Stoppers, WCIA, Legacy, and UnMask pages. No results page from any of the four named engines was returned or fetched.

These two queries are logged as method tests, not as engine coverage. Their only evidentiary value is negative and clerical: adding an engine's name to a query on this backend changes nothing in the returned set.

---

## 4. New hits register, tested against the novelty ledger

Test applied to every candidate: does any item C-001 to C-110 in Lane CB carry it? If not, is it held elsewhere in the investigation tree? If neither, it is new to the investigation. "New" here never means "new case fact" unless the item states one, and none of these does.

| ID | Item | Date | Corpus test | Held elsewhere? | Verdict and label |
|---|---|---|---|---|---|
| CH-N1 | FamilyTreeNow, people records page for 3930 Walnut St N, Springfield, IL, carrying Norma Lipskis and Eugene Lipskis entries. URL in Q2. Captured, Evidence 01 | No date shown; crawl 141 days before December 9, 2026 | No C item carries FamilyTreeNow. The nearest corpus item is the UnMask profile, which is not a C item either and sits in Lane AN as item N1 | No. A full tree grep for FamilyTreeNow returned no earlier lane file | **NEW TO THE INVESTIGATION, zero case value. Alleged in a source** (unverified aggregator). It states she is 91, thirteen years after her documented death at 78, which is the measure of its reliability. It adds address history entries in Rochester and Springfield forms that UnMask did not print in the same form, and nothing about the death, any agency, or any person connected to the case. This lane does not reproduce its telephone numbers |
| CH-N2 | LETAC course pages, "Modern High Risk Traffic Stops," Spearpoint Tactics LLC instructors Deputy Matt Marass and Sgt. Andrew Henton, Rochester Fire Department, September 23, 2026, and a February 24, 2027 listing with Matt Marass and Team. URLs in Q14. Captured, Evidence 05 | Course dates September 23, 2026 and February 24, 2027 | No C item carries LETAC. C-110 carries only the Secretary of State entity record for Spearpoint Tactics, LLC, naming Matthew Marass as registered agent | Instructor listings of this kind were worked in the Henton paper lanes in substance, but this dated public pairing under the Spearpoint name is not in the corpus | **NEW TO THE CORPUS, not a case source. Documented** (public course listing). It adds a dated, public instructor pairing to the Spearpoint record and nothing else. It states no connection to the Lipskis case, and this lane implies none |
| CH-N3 | Village of Rochester Board minutes, February 10, 2025, chief's report item on Cold Justice, a recent podcast, and 3 Crime Stoppers tips since the podcast. URL in Q11 | February 10, 2025 | **No C item carries it.** Lane CB's corpus, which breaks episode 55 into 28 claim lines, does not carry the one Board minute that followed the episode by eight days | Yes. Found, read in full, and held in Round 5 Lane AM, Section 3, with its cautions | **CORPUS GAP, not new to the investigation. Documented** (Village minutes, clerk's summary). Registered here because the novelty ledger is the test the tasking set, and any future novelty verdict that relies on C-001 to C-110 alone will miss this item. Lane AM's cautions carry forward in full: it does not name the case or the podcast, and the identification rests on date and context |
| CH-N4 | Sangamon Sun, BlockShopper republication items for the 2021 sale of 6 Willimantic Road (Flemming and Baker to Broyles), in two conflicting versions, $145,000 and $150,000. URLs in Evidence 03. Captured, Evidence 03 | Items dated October 12, 2021; dedicated page updated May 24, 2024 | No C item carries the 6 Willimantic sale. C-096 and C-097 carry the **9** Willimantic sales only | Yes. Held and read in full in Lane K, Lane AS (AS-12), and Lane BF, including the internal date and price conflict | **CORPUS GAP, not new to the investigation. Reported.** The conflict between its two versions is already documented in Lane K and is not resolved here |
| CH-N5 | Legacy.com surname index page for Lipskis, Chicago Tribune cobrand form, listing 8 obituaries for the surname including both Norma Lipskis items. URL in Q18 | No date shown | The obituaries themselves are C-012 and C-017; this index URL form is not a C item | The obituary set is held in Lane A | **NEW URL FORM ONLY, not a new source. Documented** (obituaries). Logged on the same basis as Lane AN item N2 (the WCIA WordPress endpoint) so no later lane mistakes the form for a find |

### False positives, ruled and logged so they are not chased again

| ID | Item | Why it matched | Ruling |
|---|---|---|---|
| CH-F1 | Facebook reel, Wetmercra Grockvangfar, Part 7, "CCTV Captured Mom's Last Moments," posted December 9, 2026, https://www.facebook.com/reel/29359611603706338/, captured as Evidence 02 | First name Norma only, surfaced at Q1 rank 7 | **Not this case.** The fetched page places its property on Marine Road, Troy, Illinois, and its framing is CCTV and bodycam canvassing. Rochester, Willimantic, and any Lipskis identifier are absent. **Not found** as a Lipskis source |
| CH-F2 | Two Facebook reels, posted December 3, 2026, about a woman named Norma in a dating app framing, surfaced at Q5's companion phrase query (the "Initially Called a Fall" query in the working set) | First name Norma only | **Not this case.** Different circumstances, different framing, no Rochester or Lipskis identifier in either returned summary. Not opened, because the summaries alone exclude them, and not counted as hits. Generic descriptors only, per defamation discipline |
| CH-F3 | *Breathe, Sleep, Live, Smile* (2019), a book by Edmund Lipskis and Lynn Lipskis, surfaced in the Google Books proxy query | Surname Lipskis only | **Not this victim and not this case.** An orthodontics book by unrelated authors. Logged because it is the only book result the proxy query produced |
| CH-F4 | Lumpkin v. State (Oklahoma, 1984), surfaced at Q3 rank 12 | First name Norma and the word blunt | **Not this case.** Unrelated 1984 Oklahoma appeal |
| CH-F5 | Facebook post by Erika Woods, posted July 20, 2026, surfaced at Q6 rank 0 | First name Norma and agency wording | **Not adopted.** No surname, place, or case identifier in the returned summary. Carried in Q6 as a link and generic descriptor only |

---

## 5. Snippet only register

Findings that rest on search result text alone, with no page opened in this lane. Each is labeled **Reported** at best, and none may be quoted in print on this lane's authority. Items opened and read in full in this lane (Evidence 01 to 05) are not in this register.

| ID | Item | Query and rank | What the snippet alone shows | Label |
|---|---|---|---|---|
| CH-S1 | South County Publications, Rochester Times category page carrying a May 13 village board item about Chief of Police Tim Sommer presenting an officer citation | Q11, rank 7 | That the item exists and concerns a citation presentation. No case content in the returned text | Reported, snippet only |
| CH-S2 | Sangamon County Sheriff's Office Facebook post, promotions, posted January 27, 2026, naming Matthew Marass among those congratulated | Q15, rank 5 | That the post exists and names him in a promotions context. No case content | Reported, snippet only |
| CH-S3 | Sangamon County Sheriff's Office Facebook post, Employee of the Month spotlight for Deputy Matt Marass, posted January 31, 2025 | Q15, rank 4 | A biographical summary in the returned text (Sangamon County upbringing, Rochester High School 2007, service history). Held in substance in earlier lanes; this lane did not reopen it | Reported, snippet only in this lane |
| CH-S4 | GovSalaries page, "Kaleb Johnson D," Village of Rochester, 2015 to 2021, 2018 salary $64,813 | Q12, rank 1 | Payroll republication data of the same family as C-107. This lane did not open the page and does not rely on its figures beyond identifying the item | Alleged in a source in this lane (republication, unopened); Documented in substance at C-107 |
| CH-S5 | the-toast.net aggregator page for Andrew Henton | Q14, rank 2 | That an aggregator listing exists. Its contact and address data are not reproduced and not relied on | Alleged in a source, snippet only |
| CH-S6 | ILRB decision S-CA-16-133 (PDF) | Q14, rank 3 | That a 2016 labor board decision lists a Deputy Andrew Henton among Tactical Response Unit witnesses. The PDF was not opened in this lane | Reported, snippet only in this lane; held in substance in earlier Henton lanes |
| CH-S7 | Ownerly street page for Willimantic Rd, Rochester | Q2, rank 8 | Street level sale and parcel data, including a $139K last sale figure for 6 Willimantic Rd. Not opened in this lane; street data held in Lane Z | Alleged in a source, snippet only (aggregator figures) |
| CH-S8 | Springfield Leaks and Midwest Crime Ledger comment summaries | Q10, ranks 2 and 3 | The backend's own summaries of comment threads (condolences, personal memories, coverage appreciation). The underlying threads were read in full in Rounds 1 and 6 through the connector; this lane's summaries add nothing and are not relied on | Reported, snippet only in this lane; held at C-069, C-074, C-080 |

---

## 6. Exact scoped negatives

Each negative states the query set, the backend, and the date. Every one of them is a negative of the browser.search backend on December 9, 2026, and of nothing else. None of them is a negative of Bing, DuckDuckGo, Brave, Mojeek, Yandex, Google Books, Newspapers.com, GenealogyBank, or NewsBank, because none of those was queried. See Section 2.

1. **Misspellings.** Q9, plus the Lane AN variants carried into Q1 to Q3: no source on this backend indexes this victim or this case under Liskis, Lipskus, or Lipski. **Not found**, three times.
2. **Lead agency phrase.** Q6: no source returned uses "lead agency" wording for this case, and the phrase "lead agency conducting the investigation" retrieves no case source. **Not found.** This matches Lane A Section 4.
3. **Blunt force wording.** Q3: the wording "head injuries sustained from blunt force trauma" and its variants retrieve only WCIA (C-014) and pages republishing or linking it. No second news source, agency notice, or record using that wording was returned. **Not found** for any second source.
4. **Reward wording.** Q7: the $5,000 reward retrieves only WCIA (C-014) and the Crime Stoppers program and notice pages (C-001 to C-004). No third source for the reward was returned. **Not found.**
5. **Crime Stoppers title.** Q4: under its exact title, the notice is republished outside cashfortips.us only by Housecreep (C-008), on this backend. **Not found** for any further republication.
6. **Episode and headline titles.** Q8 and the Q1, Q3, Q5 working set: "Cold case of murder reopened" retrieves only WCIA; "# 55 Norma Lipskis" retrieves only podcast directory pages carrying the held listing (C-028); "Found Dead in Her Home, Initially Called a Fall" retrieves only the Springfield Unsolved reel (C-073) plus first name false positives (CH-F2). **Not found** for any new item under any of the three titles.
7. **Petticoat Junction.** Q5: no independent restaurant source (menu, advertisement, listing, photograph, local history) was returned. The name retrieves the two held obituaries and sitcom material only. **Not found**, confirming Lane AN.
8. **Sommer and Sommers pairing.** Q11: no source outside the podcast listings, the held social posts, and the held February 10, 2025 Board minutes pairs either spelling with this case. **Not found** for any further pairing, confirming Lane AN Family 5.
9. **Johnson.** Q12: no source returned connects Kaleb Johnson or Caleb Johnson to the case, the street, or the night beyond the held podcast account (C-030) and the held ILETSB record (C-089). **Not found** for any further Johnson case source.
10. **Harris.** Q13: no source returned connects Justin Harris to the case beyond the held podcast account (C-044, C-049, C-050, C-063) and the held Village minutes (C-107). **Not found** for any second Harris case source, confirming Lane AN Family 6.
11. **Henton and the case.** Q14: no result returned connects Andrew Henton to the Lipskis case, to a July 2013 Rochester duty assignment, or to any Rochester Police work in 2013. **Not found.** His Rochester employment rests, as it did before this lane, on the held ILETSB lookup (C-088) and payroll republications (C-092, C-093).
12. **Marass and the case.** Q15: no result returned connects Matthew Marass to the Lipskis case in any way. **Not found.**
13. **Site bounded SJ-R.** Q16: the site bounded query returned an empty set on this backend. This is **not** a negative about sj-r.com's own index or about the article, which remains held at C-013 as headline and opening lines only.
14. **Google Books.** Q17 returned an empty set; the proxy query in Section 2 returned one unrelated book (CH-F3). **Not found** on this backend. No Google Books negative is claimed.
15. **Newspaper snippet services.** Q18: no Newspapers.com, GenealogyBank, or NewsBank page or snippet for this victim was returned. **Not found** on this backend. No snippet service negative is claimed, and the NewsBank article level search remains unrun by any lane, as Lane AD established.
16. **Named suspect, arrest, charge.** Across all 20 queries: no result returned names any person as a suspect in this case, and no result reports an arrest or a charge. **Not found**, consistent with the whole corpus (C-083, and Lane CB candidate (g)).
17. **Accusations in public talk.** Across all 20 queries: no result returned carries an accusation against any named private individual in connection with this death. Where public talk items were returned at all (Q6 rank 0, Q10 comment summaries), they are carried in this file as links and generic descriptors only. **Not found** for any accusation, on this backend.

---

## 7. Breadcrumb leads

For the next lane, in the order this lane would run them.

1. **Mojeek, run by hand.** Mojeek is the only named engine with a fully independent index, and it is the one gap in Section 2 that could plausibly hold a page this backend lacks. A person with a live browser should run the Lane AN 23 query set, verbatim, on Mojeek first, then on Brave and DuckDuckGo (both of which mix independent and licensed results), then Bing, then Yandex. The queries are preserved verbatim in Lane AN Section 2 and in Section 3 above, so the run is mechanical. Until that run exists, every "other indexes" claim in this investigation is open.
2. **Google Books snippet search, run by hand.** Search Google Books for "Norma Lipskis," "Lipskis" with Rochester, and "Petticoat Junction" with Rochester Station. A snippet hit in a local history or true crime compilation would be a genuinely new source class for this case; a clean zero, actually obtained from Google Books itself, would close the book route that Q17 could not.
3. **The NewsBank article level search Lane AD specified.** Still unrun after twelve rounds. It is the single route most likely to hold the unread July and August 2013 SJ-R coverage and the full August 4, 2014 article (C-013). Library access, not a search engine, is what it needs. Newspapers.com and GenealogyBank clipping searches for the victim's name belong in the same library session.
4. **The February 10, 2025 Board minutes gap in the novelty ledger.** CH-N3 is held in Lane AM but absent from Lane CB. Whoever maintains the ledger should add it, with Lane AM's cautions, because two later lanes (this one included) test novelty against C-001 to C-110 and will keep rediscovering it. The same applies to CH-N4, the 6 Willimantic sale items held in Lane K.
5. **FamilyTreeNow versus UnMask, one clerical pass.** CH-N1 prints Springfield and Rochester address entries in forms UnMask did not. Both are stale aggregators that list the victim as living at 91, and neither has case value, but a single documenting record (the Recorder deed chain already specified in Lane K, or a voter record) would close the address history question for both at once instead of lane by lane. Do not chase the Maryville entry on aggregator authority alone; Lane AN already flagged it as unverified.
6. **The December 2026 aggregator reel class.** CH-F1 and CH-F2 show a current pattern: short form true crime reels built on a first name match, posted by small accounts, which search backends surface against this case. They are false positives today. If a reel in this class ever uses the surname, the Rochester place name, or the Willimantic address, it stops being a false positive and becomes a public voice item for the Round 6 lanes. A periodic first name plus surname recheck is the cheap way to catch that turn.
7. **LETAC and Spearpoint, one completeness check.** CH-N2 gives a dated public instructor pairing for Marass and Henton in September 2026 and February 2027. If any later lane writes about Spearpoint, the LETAC archive (MTU 10 course history) is the public route to date the pairing's start, rather than the entity record alone (C-110). It has no bearing on the Lipskis case and should not be written as if it does.

---

## 8. Evidence inventory

Files in the `evidence/` folder inside this lane folder, all captured December 9, 2026:

1. `evidence/01-familytreenow-norma-lipskis-capture-2026-12-09.txt`: FamilyTreeNow people records page carrying the Norma Lipskis entry, CH-N1, as fetched, with its URL and capture date at the top. Telephone numbers from the page are not reproduced in the lane report.
2. `evidence/02-wetmercra-reel-false-positive-capture-2026-12-09.txt`: Facebook reel, CH-F1, as fetched, with the lane's relevance ruling (Troy, Illinois; not this case).
3. `evidence/03-sangamonsun-6-willimantic-broyles-capture-2026-12-09.txt`: Sangamon Sun Recorder listing page as fetched in full, plus the dedicated item's search result text, CH-N4, with both conflicting sale versions noted.
4. `evidence/04-illinoistimes-sunley-henton-capture-2026-12-09.txt`: Illinois Times, November 24, 2026, as fetched in full, C-102, with its Henton passage summarized.
5. `evidence/05-letac-marass-henton-course-capture-2026-12-09.txt`: LETAC course page, September 23, 2026, as fetched in full, CH-N2, plus the February 24, 2027 listing from search text.
6. `evidence/06-query-log-note-based-flag-2026-12-09.txt`: the note based flag for the 20 query log in Section 3, and the exact statement of the engine limit in Section 2.

Note based remainder, flagged: the query log itself is NOTE BASED, for the reason stated in Evidence 06. Search sessions cannot be captured as page evidence through the available tooling; the log's exact query strings, ranks, titles, URLs, snippet substance, and dates shown are the record, and every search can be rerun from it.

What this lane did not do: it did not operate a live browser, did not query Bing, DuckDuckGo, Brave, Mojeek, Yandex, or Google Books as distinct engines (Section 2), did not run any library, NewsBank, Newspapers.com, GenealogyBank, microfilm, or subscription pull, did not contact any person or agency, and did not send, post, or request anything.

**End of Lane CH.**
