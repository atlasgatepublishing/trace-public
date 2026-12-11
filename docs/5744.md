# Lane CA, Round 10: Weather and Sky, Hourly

## NOAA hourly observations for Springfield Capital Airport (KSPI), July 25 to 26, 2013

Atlas Gate Publishing, Henton and Lipskis investigation
Round 10, Lane CA only. Run December 9, 2026 (CST), online only, on Terry's instruction.
Mandate: pull the hourly observations for KSPI for July 25 to 26, 2013 from NOAA NCEI or another authoritative public source, hour by hour across the evening of July 25, 2013, and save the data file as evidence. This lane closes Round 7's seed 63: the night's physical conditions documented, not summarized. No FOIA work. Nothing sent.

Label key: Documented means data read in this lane from the named dataset file, saved in evidence. Reported means a named source states it. Analysis and Inference are labeled as such. All times below are Central Daylight Time (CDT, UTC minus 5 hours) unless marked UTC. The dataset's timestamps are UTC; the conversion is this lane's, stated once here and applied uniformly.

Framing rule: this file documents physical conditions at an airport weather station. It states nothing about any person, and nothing in it states or implies that any named person committed or was involved in the murder of Norma J. Lipskis.

## 1. Headline answer

**The night of July 25, 2013 at Springfield Capital Airport was clear, calm, dry, and mild, on an unbroken hourly record.** Documented from the NOAA data in evidence:

* Sky: clear (METAR code CLR, no cloud layer reported) at every hourly observation from the morning of July 25 through the night, with a single exception at 5:52 p.m., when the station reported an overcast layer at 5,500 feet (OVC055). By 6:52 p.m. the sky was clear again, and it stayed clear through the response hour and the rest of the night.
* Wind: calm (00000KT, no measurable wind) at 7:52 p.m., 8:52 p.m., 9:52 p.m., 10:52 p.m., and 11:52 p.m. local. The last measurable evening wind was 6 knots from the east northeast at 4:52 p.m.
* Precipitation: zero at every observation. The 1 hour precipitation field reads 0.00 inches all day and all night, and the station's daily summary line in the same file records 24 hour precipitation of 0.00 inches for July 25.
* Temperature: 77 degrees F at 6:52 p.m., falling steadily after sunset: 73.9 at 7:52 p.m., 68.0 at 8:52 p.m., 66.2 at 9:52 p.m., 66.0 at 10:52 p.m., 63.0 at 11:52 p.m.
* Visibility: 10 statute miles at every observation in the window (the METAR text in the file reads 10SM throughout).
* Sunset, as given in the tasking: 8:18 p.m. CDT. The response, as documented in the Crime Stoppers notice carried in the master report, was at about 9:38 p.m. CDT. The two observations bracketing the response are 8:52 p.m. (68.0 degrees, calm, clear, 10 miles visibility, no precipitation) and 9:52 p.m. (66.2 degrees, calm, clear, 10 miles visibility, no precipitation).

Analysis, stated as plainly as the data allows: on this record there was no weather event that night. No rain, no storm, no fog, no wind of any consequence, and a clear sky in the hours around the response. Any account of that evening that depends on rain, storm, reduced visibility, or wind at Rochester would have to explain why the airport station, roughly ten miles northwest of Rochester, recorded none of it. This lane makes no claim about conditions at any specific address; it documents the station record, which is the closest authoritative hourly record to the scene that exists.

## 2. The source, and how the data was obtained

* Documented: NOAA National Centers for Environmental Information, Global Hourly (Integrated Surface Database) data, station 72439093822. The station identifiers, as the file itself carries them: USAF station 724390, WBAN 93822, call sign KSPI, name Springfield Capital Airport. The full year 2013 file for the station was downloaded from NOAA's public Global Hourly data store (the noaa-global-hourly-pds archive that the NCEI Global Hourly access pages resolve to) and is saved in evidence at noaa-global-hourly-kspi-724390-93822-2013-full-year.csv (about 6.4 MB). The file's own rows for this station carry the raw METAR text in the remarks field, so every value in Section 3 can be checked against the original observation text without leaving the evidence folder.
* Documented: two derived extracts are saved beside it. kspi-hourly-local-2013-07-25-0000-to-2013-07-26-1200-cdt.csv is this lane's conversion of the FM-15 and FM-16 reports for local July 25, 2013, midnight to July 26, noon: local time, temperature, wind, visibility, sky code taken from the METAR text, 1 hour precipitation, and a METAR excerpt for each row, 36 rows. iem-asos-spi-20130725-27-utc.csv is an independent copy of the same ASOS observations from the Iowa Environmental Mesonet ASOS archive (Iowa State University), which republishes the same NWS and FAA station reports, downloaded for July 25 to 27 in UTC; its rows agree with the NOAA file, including the clear sky codes and zero precipitation, and it is saved as a cross check, labeled as a republication of the same underlying reports, not as a second station.
* Route notes, for the record: the older NCEI paths for this data (the pub/data/noaa ISD path and the GHCNh by year path for station USW00014940) returned 404 responses in this lane, and the Global Hourly access URL for the station resolves through a redirect to the public data store named above, where the station file sits under the key for station 72439093822. Those are facts about the routes as they stood on December 9, 2026, recorded so the download can be repeated.
* Station facts from the file itself: latitude and longitude and elevation are carried in every row of the source file. The station is the Springfield Capital Airport ASOS, an automated station (the METAR remarks read AO2). Rochester, Illinois is southeast of the airport. No closer hourly station record for Rochester itself exists in the NOAA hourly data; KSPI is the authoritative hourly record for the area, which is why the tasking named it.

## 3. The hourly record, July 25, 2013, local time (CDT)

Documented, from the NOAA file in evidence, FM-15 hourly reports at 52 minutes past each hour. Sky is the cloud code in the observation's own METAR text (CLR means no cloud layer reported; OVC055 means overcast at 5,500 feet). Precipitation is the 1 hour amount in inches. Wind is in miles per hour as converted from the reported knots; "calm" is the station's own 00000KT report.

| Local time (CDT) | Temp (F) | Wind | Visibility | Sky | Precip (in) |
|---|---|---|---|---|---|
| 12:52 a.m. | 61.0 | NE 3 mph | 10 mi | CLR | 0.00 |
| 1:52 a.m. | 59.0 | E 5 mph | 10 mi | CLR | 0.00 |
| 2:52 a.m. | 57.9 | calm | 10 mi | CLR | 0.00 |
| 3:52 a.m. | 57.0 | calm | 10 mi | CLR | 0.00 |
| 4:52 a.m. | 55.0 | calm | 10 mi | CLR | 0.00 |
| 5:52 a.m. | 54.0 | calm | 10 mi | CLR | 0.00 |
| 6:52 a.m. | 57.9 | calm | 10 mi | CLR | 0.00 |
| 7:52 a.m. | 64.9 | calm | 10 mi | CLR | 0.00 |
| 8:52 a.m. | 69.1 | calm | 10 mi | CLR | 0.00 |
| 9:52 a.m. | 73.0 | calm | 10 mi | CLR | 0.00 |
| 10:52 a.m. | 75.0 | calm | 10 mi | CLR | 0.00 |
| 11:52 a.m. | 78.1 | ENE 7 mph | 10 mi | CLR | 0.00 |
| 12:52 p.m. | 79.0 | calm | 10 mi | CLR | 0.00 |
| 1:52 p.m. | 78.1 | W 5 mph | 10 mi | CLR | 0.00 |
| 2:52 p.m. | 80.1 | NE 3 mph | 10 mi | CLR | 0.00 |
| 3:52 p.m. | 81.0 | calm | 10 mi | CLR | 0.00 |
| 4:52 p.m. | 79.0 | ENE 7 mph | 10 mi | CLR | 0.00 |
| 5:52 p.m. | 77.0 | calm | 10 mi | OVC055 | 0.00 |
| 6:52 p.m. | 77.0 | calm | 10 mi | CLR | 0.00 |
| 7:52 p.m. | 73.9 | calm | 10 mi | CLR | 0.00 |
| 8:52 p.m. | 68.0 | calm | 10 mi | CLR | 0.00 |
| 9:52 p.m. | 66.2 | calm | 10 mi | CLR | 0.00 |
| 10:52 p.m. | 66.0 | calm | 10 mi | CLR | 0.00 |
| 11:52 p.m. | 63.0 | calm | 10 mi | CLR | 0.00 |

The day's shape, from the same record: a cool clear morning (54 degrees at 5:52 a.m.), a warm clear afternoon peaking at 81.0 degrees at 3:52 p.m., dewpoints rising through the evening (15.6 degrees C at 6:52 p.m., 17.8 degrees C at 8:52 p.m., in the METAR text in evidence), and a steady temperature fall after sunset with no change in sky, wind, or precipitation. The one cloud observation of the day, the 5:52 p.m. overcast layer at 5,500 feet, is flanked by clear reports at 4:52 p.m. and 6:52 p.m. and does not recur that night.

## 4. The night continues: July 26, 2013, early hours

Documented, same source and format:

| Local time (CDT) | Temp (F) | Wind | Visibility | Sky | Precip (in) |
|---|---|---|---|---|---|
| 12:52 a.m. | 61.0 | S 3 mph | 10 mi | CLR | 0.00 |
| 1:52 a.m. | 63.0 | S 5 mph | 10 mi | CLR | 0.00 |
| 2:52 a.m. | 62.1 | calm | 10 mi | CLR | 0.00 |
| 3:52 a.m. | 62.1 | S 7 mph | 10 mi | CLR | 0.00 |
| 4:52 a.m. | 62.1 | SSW 7 mph | 10 mi | CLR | 0.00 |
| 5:52 a.m. | 63.0 | S 7 mph | 10 mi | BKN080 | 0.00 |
| 6:52 a.m. | 64.9 | S 7 mph | 10 mi | FEW080 | 0.00 |
| 7:52 a.m. | 66.9 | SSW 8 mph | 10 mi | BKN060 | 0.00 |
| 8:52 a.m. | 70.0 | SSW 8 mph | 10 mi | BKN060 | 0.00 |
| 9:52 a.m. | 69.1 | SSW 6 mph | 10 mi | SCT050 | 0.00 |
| 10:52 a.m. | 70.0 | S 5 mph | 10 mi | BKN055 | 0.00 |
| 11:52 a.m. | 72.0 | SSW 6 mph | 10 mi | BKN070 | 0.00 |

Cloud cover arrives only on the morning of July 26, from 5:52 a.m. onward, as broken and scattered layers at 5,000 to 8,000 feet, still with no precipitation at any hour and visibility still 10 miles. Nothing in the July 26 record reaches back into the night of July 25: the change is a morning change, six to eight hours after the response.

## 5. What this closes, and its limits

* Seed 63, closed: the physical conditions on the night of July 25, 2013 are now documented from the authoritative hourly record, in a saved data file, hour by hour, and not summarized from memory or from a secondary weather history site. The one line summary the record supports: a clear, calm, dry, mild summer night, 68 degrees and falling at the response hour, with 10 mile visibility and no precipitation at any point in the day or night.
* Limits, stated plainly: (1) KSPI is an airport station northwest of Springfield; Rochester is southeast of Springfield. Conditions at the station are the documented record for the area, not a measurement taken at 6 Willimantic. (2) The hourly reports are the routine FM-15 observations at 52 minutes past the hour; the file contains no special (FM-16) observations inside the evening window that would change any value in Section 3, and the IEM cross check, which carries the same reports, shows the same picture. (3) CLR in a METAR from an automated station means no cloud layer was reported by the station's ceilometer, which senses clouds up to about 12,000 feet; it is the record's own code and is carried here as the record gives it. (4) This lane documents conditions only. It draws no conclusion about lighting at any address, about what any person could or could not see, or about any event of that night beyond the weather itself. Sunset at 8:18 p.m. CDT is carried from the tasking and is labeled Reported for this file; the dataset does not itself record sunset.

## 6. Evidence inventory

Evidence folder: evidence/ inside this lane folder. The data files are the evidence; this file is their index.

1. noaa-global-hourly-kspi-724390-93822-2013-full-year.csv: the NOAA NCEI Global Hourly (ISD) file for station 72439093822 (KSPI), full year 2013, as downloaded, about 6.4 MB, including the raw METAR text in the remarks field of every row.
2. kspi-hourly-local-2013-07-25-0000-to-2013-07-26-1200-cdt.csv: this lane's derived hourly extract, local July 25 midnight to July 26 noon CDT, 36 rows, with local and UTC times, temperature, wind, visibility, sky code from the METAR text, 1 hour precipitation, and a METAR excerpt per row.
3. iem-asos-spi-20130725-27-utc.csv: the Iowa Environmental Mesonet ASOS archive copy of the same station reports for July 25 to 27, 2013 (UTC), saved as an independent cross check of the same underlying NWS and FAA observations.

## Closing statement

Round 7's seed 63 asked for the night's physical conditions documented rather than summarized. They now are. The NOAA Global Hourly file for Springfield Capital Airport shows July 25, 2013 as a dry, clear day that cooled from an 81 degree afternoon into a calm, clear night: no precipitation in any hour, 10 mile visibility in every observation, wind calm from 6:52 p.m. through the end of the night, and temperatures of 68.0 degrees at 8:52 p.m. and 66.2 degrees at 9:52 p.m. bracketing the approximately 9:38 p.m. response. The only cloud in the evening record is a single overcast report at 5,500 feet at 5:52 p.m., gone by the next hour. Cloud cover did not arrive until the morning of July 26. The full year station file, the local time hourly extract, and an independent archive copy of the same reports are all saved in this lane's evidence folder.
