export const dynamic = "force-static"

const base = "https://www.stephenmccarthypa.com"

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Stephen McCarthy Writing</title>
    <link>${base}/writing</link>
    <description>Exercises and essays on clinical AI evaluation, psychiatric diagnosis, clinical reasoning and how to read health research.</description>
    <language>en-us</language>
    <lastBuildDate>Mon, 21 Dec 2026 22:40:00 GMT</lastBuildDate>
    <atom:link href="${base}/feed.xml" rel="self" type="application/rss+xml" />
    <item>
      <title>Booked or attended? A clinical AI documentation exercise</title>
      <link>${base}/writing/booked-or-attended</link>
      <guid isPermaLink="true">${base}/writing/booked-or-attended</guid>
      <pubDate>Mon, 21 Dec 2026 20:45:00 GMT</pubDate>
      <description>Try three fictional records, check the evidence behind an appointment status and reproduce the scoring.</description>
    </item>
    <item>
      <title>How to Read Health Claims and Evidence: Association, Causation, and Uncertainty</title>
      <link>${base}/writing/how-to-read-health-claims-and-evidence</link>
      <guid isPermaLink="true">${base}/writing/how-to-read-health-claims-and-evidence</guid>
      <pubDate>Fri, 09 Oct 2026 00:00:00 GMT</pubDate>
      <description>What does a 50% lower risk mean? Compare three fictional studies with an interactive chart and a one-page handout.</description>
    </item>
    <item>
      <title>Mental Health Is the New Theology of the West</title>
      <link>${base}/briefing/mental-health-theology</link>
      <guid isPermaLink="true">${base}/briefing/mental-health-theology</guid>
      <pubDate>Thu, 23 Jul 2026 04:00:00 GMT</pubDate>
      <description>A producer briefing featuring the final 2:29 TCN submission on diagnostic reification, trauma-category expansion, and therapeutic culture.</description>
    </item>
    <item>
      <title>AuDHD, Psychiatric Ontology, and the Difference Between Naming and Explaining</title>
      <link>${base}/writing/audhd-psychiatric-ontology</link>
      <guid isPermaLink="true">${base}/writing/audhd-psychiatric-ontology</guid>
      <pubDate>Sun, 19 Jul 2026 04:00:00 GMT</pubDate>
      <description>A critique of diagnostic reification and circular explanation.</description>
    </item>
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
