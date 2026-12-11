# Lane CF Capture Log

All operations run December 9, 2026, between 21:50 and 21:55 Central, through the Facebook connector CLI (/opt/hatch/bin/facebook-cli) on the user's already connected account, and through the cross platform social search restricted to platform=facebook. Read only. No contact, message, reaction, comment, post, join, follow, or edit was made. Social search exports are saved in this folder as the XML files named below. CLI reads are captured as structured extracts in cli-captures.md (post IDs, dates, counts, comment IDs, reply counts, comment URLs, and short text or descriptors), following the Lane AZ capture style from Round 6 remediation. One comment containing an unrelated accusation against named people, and one comment containing a third party email address, are captured as descriptors only, per the lane defamation and privacy rules.

## Account check

| # | Operation | Query / target | Result |
|---|---|---|---|
| 0 | facebook-cli me | connected account | Account connected; identity returned. No case content. |

## Social search batches (platform=facebook), exports saved as themselves

| # | File | Queries | Kept results | Case relevant results |
|---|---|---|---|---|
| S1 | social-search-01-core-terms.xml | "Norma Lipskis Rochester Illinois murder"; "Lipskis Willimantic Rochester"; "Norma Lipskis cold case"; "Rochester Illinois unsolved murder Norma" | 19 | Springfield Leaks Feb 6, 2025 post; Midwest Crime Ledger Oct 24, 2026 post; both Springfield Unsolved reels (Jul 21, 2026). Remainder: unrelated Norma Carriker (Troy, IL) material and other noise. |
| S2 | social-search-02-notorious-escapades-empty.xml | "Notorious Escapades podcast Norma Lipskis episode"; "Notorious Escapades Rochester Illinois cold case"; "Casey Rae Notorious Escapades episode 55"; "Notorious Escapades episode 102 Lipskis" | 0 | None. Stood down, no post blocks. |
| S3 | social-search-03-crimestoppers-willimantic.xml | "Crime Stoppers Sangamon Menard Norma Lipskis reward"; "Rochester Illinois murder 2013 Willimantic Drive"; "Rochester cold case Illinois woman found dead home"; "Willimantic Drive Rochester Illinois" | 1 | Springfield Leaks post only. No Crime Stoppers post. |
| S4 | social-search-04-lipskis-broad.xml | "Lipskis"; "Norma Rochester Illinois Petticoat Junction"; "Springfield Unsolved Norma Lipskis"; "Midwest Crime Ledger Lipskis" | 37 (4 demoted) | Known items only. Remainder: European surname noise, Rochester NY material. |
| S5 | social-search-05-agencies-crimestoppers.xml | "Crime Stoppers Sangamon Menard cold case homicide reward"; "Rochester Police Department Illinois cold case"; "Sangamon County Sheriff cold case homicide 2013"; "cashfortips cold case Rochester" | 1 | Springfield Leaks post only. No agency page post. |
| S6 | social-search-06-notorious-variants-empty.xml | "Notorious Escapades true crime podcast Springfield Illinois"; "Notorious Escapades podcast episode Rochester"; "Casey Rae podcast Rochester police chief Sommers"; "Notorious Escapades Spotify cold case Illinois" | 0 | None. Stood down, no post blocks. |
| S7 | social-search-07-historical-2013-2017-empty.xml | "Norma Lipskis Rochester homicide"; "Rochester Illinois woman found dead bathroom floor"; "Lipskis homicide Rochester police"; date window 2013-01-01 to 2017-12-31 | 0 | None. No Facebook post from 2013 to 2017 surfaced. |
| S8 | social-search-08-private-group-filter-empty.xml | "Lipskis Rochester murder"; "Norma Lipskis"; group filter: Rochester Illinois News and Information | 0 | None. Consistent with a private group the account does not belong to. |
| S9 | social-search-09-rochester-murder-engagement.xml | "Rochester Illinois murder unsolved"; "Rochester cold case Illinois"; "unsolved murder Rochester Illinois woman"; ranking: engagement | 18 (1 demoted) | Known items, plus NEW: Casey Rae post, Sep 18, 2026, in the Midwest & Arkansas: Missing, Murdered & Unsolved group, https://www.facebook.com/groups/missourismissingwomen/permalink/1601562318134709/ |
| S10 | social-search-10-ep102-sommers.xml | "Notorious Escapades episode 102"; "Casey Rae podcast episode 102 Rochester Illinois"; "Chief Sommers Rochester police Norma Lipskis podcast"; "Lipskis anniversary Rochester Illinois" | 13 | None case relevant. All 13 blocks are unrelated content. No episode 102 post, no Sommers post. |
| S11 | social-search-11-ledger-leaks-pages.xml | "Midwest Crime Ledger Rochester Illinois cold case"; "Midwest Crime Ledger unsolved Illinois"; "Springfield Leaks cold case homicide Rochester" | 33 | Known items only (Springfield Leaks post, Springfield Unsolved reel 1). No second Ledger case post, no second Leaks case post. |
| S12 | (no export; zero blocks) | authors filter: Casey Rae; "Rochester Illinois unsolved case podcast episode"; "Norma Lipskis episode"; "Notorious Escapades Rochester" | 0 | None. The author filter returned no blocks even though Casey Rae posts exist and were found by other routes; the filter is recorded as unreliable for this author. |

## CLI post reads and comment reads

| # | Operation | Target | Result count |
|---|---|---|---|
| C1 | post read --url | Springfield Leaks post, https://facebook.com/100064670292751/posts/pfbid0PAR1656iXcGv1zBk8aoyxApKuVypRFEoSSpcxM7LnK8QetjCTS7wAMmBHVRexC3el/ (post_id 1014472660718401) | 1 post; metadata comments 16 |
| C2 | post comments read --post-id 1014472660718401 --limit 20 | Springfield Leaks thread | 16 top level comments; no paging cursor returned; reply counts sum to 30 replies, not returned |
| C3 | post reactions read --post-id 1014472660718401 | Springfield Leaks post | 143 total: 80 Like, 62 Sad, 1 Wow |
| C4 | post read --url | Midwest Crime Ledger post, https://facebook.com/61586189141913/posts/pfbid0bzu9ff8MDypP37dtHFPYLBdzhtMgtU6DZ4bja631yMe2LE7aG8XA6FF3stjxTHVwl/ (post_id 122156861487206304) | 1 post; metadata comments 11 |
| C5 | post comments read --post-id 122156861487206304 --limit 20 | Midwest Crime Ledger thread | 11 top level comments; reply counts sum to 10 replies, not returned |
| C6 | post reactions read --post-id 122156861487206304 | Midwest Crime Ledger post | 101 total: 76 Like, 17 Sad, 4 Love, 4 Wow |
| C7 | post read --url | American Dread post, https://facebook.com/61579726018372/posts/pfbid02x3zB4r9xvrPX83tYdhGrJorD9AhLHTfLbXGVhVfrQU9mi1GsbNMTUxX6Ui7mYQQ7l/ (post_id 122167268558990867) | 1 post; metadata comments 22 |
| C8 | post comments read --post-id 122167268558990867 --limit 20 | American Dread thread | 20 top level comments returned; no paging cursor returned; 2 metadata comments unaccounted for at this depth |
| C9 | post read --url | Springfield Unsolved reel 1, https://www.facebook.com/reel/1336252984850942/ (post_id 27972081369081907) | 1 post; comments 0 |
| C10 | post comments read --post-id 27972081369081907 --limit 20 | Reel 1 thread | 0 comments |
| C11 | post read --url | Springfield Unsolved reel 2, https://www.facebook.com/reel/896027063557264/ (post_id 27972096299080414) | 1 post; comments 0 |
| C12 | post read --url | Casey Rae announcement, Podcasters on Facebook group, https://facebook.com/groups/13344770373/permalink/10170596079960374/ | 1 post; metadata comments 2 |
| C13 | post comments read --post-id 10170596079960374 --limit 20 | Announcement thread | 0 comments returned, against a metadata count of 2. Gap persists from Round 6. |
| C14 | post comments read --post-id 10171359425005374 --limit 20 | May 29, 2025 Podcasters group post (unacknowledged tips post) | 0 comments; consistent with group metadata comment_count 0 |
| C15 | post read --url | Casey Rae post, Midwest & Arkansas group, https://facebook.com/groups/missourismissingwomen/permalink/1601562318134709/ | 1 post; comments 0 |
| C16 | post read --url | Share post, Midwest & Arkansas group, https://facebook.com/groups/missourismissingwomen/permalink/1642244607399813/ | 1 post; comments 0 |
| C17 | link-sharing decode-url | https://www.facebook.com/share/p/19VhMwzWAR/ | Decoded to the Midwest Crime Ledger post, story_fbid 122156861487206304, page id 61586189141913 |
| C18 | post read --url | Guest solicitation post, Podcasters group, https://facebook.com/groups/13344770373/permalink/10170579891400374/ | 1 post; metadata comments 9 (group search metadata said 23; counts conflict across surfaces) |
| C19 | post comments read --post-id 10170579891400374 --limit 20 | Guest solicitation thread | 7 top level comments; reply counts sum to 15, not returned; no case content |
| C20 | profile info --profile-id 61561256707836 | Notorious Escapades mention target from a Nov 2, 2026 Podcasters group welcome post | FAILED: HTTP 403 Profile Not Accessible. Guidance run once; no guidance available. Not retried. |

## CLI group searches and in group post searches

| # | Operation | Query / group | Result |
|---|---|---|---|
| G1 | groups search --keywords 'Rochester Illinois' | group discovery | 5 groups: Rochester Illinois News and Information (CLOSED, 877 members, id 1550585278639226); Rochester Illinois Lost Pets (OPEN, 275, id 2158668220843510); Rochester Elementary School PTO (CLOSED, about 1,000, id 589927737724989); Who's your Teacher in Rochester, IL? (CLOSED, 7,000, id 207955492592328); one unrelated Springfield school group (CLOSED) |
| G2 | groups search --keywords 'Crime Stoppers Sangamon' | group discovery | No Crime Stoppers group returned; results were Sangamon County Scanner 2.0 (CLOSED, 37,000, id 1030829061648121) and a Sheriff's Office reunion group (CLOSED, 218) |
| G3 | groups search --keywords 'Sangamon County Scanner' | group discovery | Sangamon County Scanner 2.0 (CLOSED, 37,000) plus out of area scanner groups |
| G4 | groups search --keywords 'Remembering Springfield' | group discovery | Remembering Springfield, IL (OPEN, 8,000, id 35711284230); Remembering Springfield Illinois Good Old Days (OPEN, 25,000, id 302725063571096); others unrelated |
| G5 | groups search --keywords 'Notorious Escapades' | group discovery | 0 groups |
| G6 | groups search --keywords 'Springfield Unsolved' | group discovery | No Springfield IL group; results were Ohio, Missouri, and Connecticut groups |
| G7 | groups posts --group-id 13344770373 --query 'Lipskis' | Podcasters on Facebook (public) | 1 post: the May 29, 2025 unacknowledged tips post (id 10171359425005374) |
| G8 | groups posts --group-id 13344770373 --query 'Norma' | Podcasters on Facebook | 0 posts returned, although the Feb 3, 2025 announcement contains the name. Group search indexing gap, recorded. |
| G9 | groups posts --group-id 13344770373 --query 'Rochester' | Podcasters on Facebook | 20 posts returned, all relevance noise (other Rochesters, generic threads); no case post |
| G10 | groups posts --group-id 13344770373 --query 'Notorious Escapades' | Podcasters on Facebook | Case posts (May 29, 2025; Feb 3, 2025) plus show self promotion posts: guest solicitation Jan 28, 2025 (id 10170579891400374); show link posts Feb 22, Feb 26, Aug 30, 2025; a Nov 2, 2026 welcome post tagging a Notorious Escapades profile (mention id 61561256707836) |
| G11 | groups posts --group-id 1550585278639226 --query 'Lipskis' | Rochester Illinois News and Information (CLOSED, non member) | 0 posts. Non member result; not proof of absence inside. |
| G12 | groups posts --group-id 1030829061648121 --query 'Lipskis' | Sangamon County Scanner 2.0 (CLOSED, non member) | 0 posts. Non member result; not proof of absence inside. |
| G13 | groups posts --group-id 2158668220843510 --query 'Lipskis' | Rochester Illinois Lost Pets (OPEN) | 0 posts |
| G14 | groups posts --group-id 2158668220843510 --query 'Willimantic' | Rochester Illinois Lost Pets (OPEN) | 0 posts |
| G15 | groups posts --group-id 35711284230 --query 'Lipskis' | Remembering Springfield, IL (OPEN) | 0 posts |
| G16 | groups posts --group-id 35711284230 --query 'Petticoat' | Remembering Springfield, IL (OPEN) | 0 posts |
| G17 | groups posts --group-id 302725063571096 --query 'Lipskis' | Remembering Springfield Illinois Good Old Days (OPEN) | 0 posts |
| G18 | groups details --group-id 'missourismissingwomen' | Midwest & Arkansas: Missing, Murdered & Unsolved | Public group (OPEN), 815 members, created Nov 18, 2020, name last changed Aug 12, 2026; account is a non member viewer |
| G19 | groups posts --group-id 'missourismissingwomen' --query 'Lipskis' | Midwest & Arkansas group | 2 posts, both by the podcaster: Sep 18, 2026 episode share (id 1601562318134709) and Oct 31, 2026 share link post (id 1642244607399813) |
| G20 | groups posts --group-id 'missourismissingwomen' --query 'Rochester' | Midwest & Arkansas group | Same 2 posts |
| G21 | groups posts --group-id 'missourismissingwomen' --query 'Norma' | Midwest & Arkansas group | Same 2 posts |
| G22 | groups posts --group-id 'missourismissingwomen' --query 'Lipskis' --after (page 2) | Midwest & Arkansas group | 0 further posts. The 2 posts are the complete in group result at this depth. |
