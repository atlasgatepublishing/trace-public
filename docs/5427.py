import fitz, sys, textwrap
def make(path, title, url, captured, body):
    doc = fitz.open()
    lines = [title, "URL: "+url, "Captured: "+captured, ""]
    for para in body.split("\n"):
        lines.extend(textwrap.wrap(para, 95) or [""])
    page = None; y = 50
    for ln in lines:
        if page is None or y > 780:
            page = doc.new_page(width=612, height=792); y = 50
        page.insert_text((50, y), ln[:120], fontsize=9, fontname="helv")
        y += 13
    doc.save(path); doc.close()
    print("wrote", path)
make("evidence/spotify-creators-episode-55-page.pdf",
 "Spotify for Creators / Podcasters page: # 55 Norma Lipskis, Notorious Escapades",
 "https://podcasters.spotify.com/pod/show/notoriousescapades/episodes/55-Norma-Lipskis-e2uakoh",
 "2026-12-09 (CST), text fetch via browser.open, page crawled 2026-12-10 02:50 UTC",
 "# 55 Norma Lipskis\nNotorious Escapades Feb 02, 2025\nDuration 58:09\nEpisode description shown in feed and listing: I sit down with Chief Tim Sommers who was first on scene for Norma's case.\nNo comment text, review text, or listener question text appears anywhere in the fetched page text. The page lists the show episode catalogue, including: #102 It's the most wonderful time of the year. I talk about updates on Norma's case and crime statistics for the holidays. Dec 06, 2026 28:29")
make("evidence/castbox-channel-page.pdf",
 "Castbox channel page: Notorious Escapades",
 "https://castbox.fm/channel/id5712429",
 "2026-12-09 (CST), text fetch via browser.open, page crawl dated 2026-10-27 23:08 UTC",
 "Notorious Escapades | Listen Free on Castbox.\nSubscribed: 2 Played: 62\nCopyright Casey Rae\nDescription: I cover true crime and pop culture.\n98 Episodes listed, episode 100 dated 2026-10-22 at top.\nA Comments heading appears at the foot of the fetched page with no comment text under it in the fetched copy. No comment naming Norma Lipskis or episode 55 was readable on this route.")
make("evidence/reason-fm-reviews-page.pdf",
 "Reason.fm podcast page: Notorious Escapades, ranking and reviews (Apple Podcasts reviews mirror)",
 "https://reason.fm/podcast/notorious-escapades/",
 "2026-12-09 (CST), text fetch via browser.open, page crawled 2026-12-10 02:49 UTC",
 "Notorious Escapades by Casey Rae. Description: I cover true crime and pop culture. You can email me at semo81@aol.com with any questions\nSection: What listeners say. A curated, balanced selection of Apple Podcasts reviews.\nReview shown in full: Love the vibe of the hosts. They keep it honest and real. Love the different topics. If you want a real podcast, this is it! bookliver81, Jun 2024\nNo other review text is shown on the fetched page. The one review shown is about the show in general, predates episode 55, and says nothing about the Lipskis case.")
