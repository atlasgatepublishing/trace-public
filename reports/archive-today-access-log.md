# archive.today access log, Lane CG, December 9, 2026 (CST)

Method: plain HTTPS fetch (curl, desktop Chrome user agent string) of the standard
archive.today URL-history interface, `https://<mirror>/<target URL>`, for the test target
`https://www.cashfortips.us/Archives/Cold-Cases/seeking-information-about-2013-death-of-norma-lipskis`.
No live browser was operated (outside this lane's tooling).

Results per mirror (raw responses saved in this folder as at-test-<mirror>.html):

| Mirror | Result |
|---|---|
| archive.ph | HTTP 200, 59,186 bytes: a CAPTCHA page. Visible text: "One more step. Please complete the security check to access. Why do I have to complete a CAPTCHA? Completing the CAPTCHA proves you are a human..." No snapshot data returned. |
| archive.is | HTTP 200, 59,185 bytes: same CAPTCHA security-check page. |
| archive.li | HTTP 200, 59,187 bytes: same CAPTCHA security-check page. |
| archive.vn | HTTP 200, 59,186 bytes: same CAPTCHA security-check page. |
| archive.today | HTTP 301, redirects to archive.ph; final page is the same CAPTCHA page (59,186 bytes). |
| archive.md | HTTP 302, redirects to archive.li; final page is the same CAPTCHA page (59,186 bytes). |
| archive.fo | HTTP 302 redirect; same archive.today service, CAPTCHA-walled like the others. |
| archive.ec | HTTP 200, 44,410 bytes: NOT the archive service. The saved page is a parked-domain sales page ("archive.ec has been informing visitors about topics such as... More domains at Seo.Domains"). archive.ec is a dead mirror. |

Conclusion: every live archive.today mirror serves this client a CAPTCHA challenge
before any URL history or snapshot is shown. No archive.today query in this lane
returned snapshot data, so this lane can state NO archive.today negative and NO
archive.today positive for any case URL. The archive.today class remains
UNRESOLVED, not negative. Closing it needs a live browser session that can pass
the security check (see report, live browser requirements).

Secondary routes tried:
1. Web search (browser.search) for indexed archive.today snapshots of case URLs:
   queries "archive.ph cashfortips.us Norma Lipskis" and
   "\"archive.today\" OR \"archive.ph\" giglio-bradylist.com Andrew Henton"
   returned no archive.today snapshot of any case URL (results were the live
   cashfortips.us pages and unrelated items). TEXT ONLY, NOT CAPTURED: search
   result pages were not saved as captures; see the report register.
2. Memento Time Travel API (timetravel.mementoweb.org), which aggregates
   archive.today among other archives: HTTPS request returned an empty reply
   from the server (curl exit 52). No data obtained; this is a failed route,
   not a negative.
3. One page-fetch (browser.open) attempt on an archive.ph URL-history page
   failed with an upstream network error and returned no content.
