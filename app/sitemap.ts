import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.stephenmccarthypa.com"
  const currentRevision = new Date("2026-11-10T00:00:00-05:00")

  const comparisonRevision = new Date("2026-12-21T17:40:00-05:00")
  const mediaRevision = new Date("2026-12-21T16:37:33-05:00")
  const decemberRevision = new Date("2026-12-21T15:45:00-05:00")
  return [
    { url: `${base}/writing/booked-or-attended`, lastModified: mediaRevision, changeFrequency: "yearly", priority: 0.85 },
    { url: `${base}/writing/how-to-read-health-claims-and-evidence`, lastModified: comparisonRevision, changeFrequency: "yearly", priority: 0.9 },
    { url: `${base}/`, lastModified: decemberRevision, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/about`, lastModified: comparisonRevision, changeFrequency: "yearly", priority: 0.8 },
    {
      url: `${base}/consulting`,
      lastModified: currentRevision,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${base}/psychworkflowbench`,
      lastModified: decemberRevision,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${base}/psychworkflowbench/sample.html`,
      lastModified: currentRevision,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/case-factory`,
      lastModified: currentRevision,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${base}/professional-record`, lastModified: decemberRevision, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/writing`, lastModified: comparisonRevision, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${base}/writing/audhd-psychiatric-ontology`,
      lastModified: currentRevision,
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${base}/briefing/mental-health-theology`,
      lastModified: currentRevision,
      changeFrequency: "yearly",
      priority: 0.9,
    },
    { url: `${base}/profiles-and-sources`, lastModified: new Date("2026-12-21T18:20:24-05:00"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: currentRevision, changeFrequency: "monthly", priority: 0.75 },
  ]
}
