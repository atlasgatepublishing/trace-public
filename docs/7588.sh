#!/bin/bash
# Lane CL CDX pulls. Command per domain:
# curl -s "https://web.archive.org/cdx/search/cdx?url=<DOMAIN>/*&output=text&fl=timestamp,original,statuscode,mimetype,digest&collapse=urlkey"
cd "$(dirname "$0")"
for d in rochesteril.org rochesterilpolice.com rochester.illinois.gov sangamonil.gov sangamoncounty-sheriff.com sheriff.co.sangamon.il.us cashfortips.us giglio-bradylist.com sj-r.com wcia.com spearpoint.us spearpointtactics.com therochesterstation.com legacy.com anchor.fm open.spotify.com isp.illinois.gov ptb.illinois.gov ilrb.illinois.gov idoc.illinois.gov auditor.illinois.gov icjia.illinois.gov data.illinois.gov; do
  out="cdx-${d}.txt"
  if [ -s "$out" ]; then echo "SKIP $d (exists)"; continue; fi
  echo "PULL $d $(date -u +%H:%M:%S)"
  curl -s --max-time 600 "https://web.archive.org/cdx/search/cdx?url=${d}/*&output=text&fl=timestamp,original,statuscode,mimetype,digest&collapse=urlkey" -o "$out.tmp"
  mv "$out.tmp" "$out"
  echo "DONE $d lines=$(wc -l < "$out") bytes=$(stat -c%s "$out")"
done
echo ALLDONE
