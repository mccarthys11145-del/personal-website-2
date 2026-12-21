import Link from "next/link"
import Breadcrumbs from "@/components/breadcrumbs"
import { createPageMetadata } from "@/lib/site-metadata"

export const metadata = createPageMetadata({
  title: "Professional Profiles",
  description: "Find Stephen McCarthy’s professional profiles, physician assistant background, and clinical AI consulting work in Allentown, Pennsylvania.",
  path: "/profiles-and-sources",
})

const projects = [
  {
    name: "TrainWreck Bench",
    description: "Compare two fictional notes with the same score and different consequences",
    href: "https://trainwreck-bench.mccarthys11145.chatgpt.site/resources/two-nineties.html",
  },
  {
    name: "Governance and regulatory research",
    description: "Eight papers, narrated briefings and a board minutes exercise",
    href: "https://stephen-mccarthy-governance.mccarthys11145.chatgpt.site/",
  },
  {
    name: "Why two trading days shared one settlement date",
    description: "A calendar, a rule change and four trades around Memorial Day",
    href: "https://stephenmccarthy234466.substack.com/p/why-two-trading-days-shared-one-settlement",
  },
  {
    name: "ThePsychPA",
    description: "Stephen’s educational videos on mental health and clinical reasoning",
    href: "https://www.youtube.com/@thepsychpa",
  },
]
const profiles = [
  {
    name: "Substack",
    description: "Stephen McCarthy’s research on financial regulation and corporate governance",
    href: "https://substack.com/@stephenmccarthy234466",
  },
  {
    name: "Medium",
    description: "Writing on clinical reasoning and evidence",
    href: "https://stephenmccarthypa.medium.com/about",
  },
  {
    name: "X",
    description: "Short questions about clinical documentation",
    href: "https://x.com/smccarthpa11145",
  },
  {
    name: "GitHub",
    description: "Evaluation examples and research tools",
    href: "https://github.com/mccarthys11145-del",
  },
  {
    name: "BrandYourself",
    description: "Professional background and writing",
    href: "https://stephenmccarthypa.brandyourself.com/",
  },
  {
    name: "LinkedIn",
    description: "Professional profile",
    href: "https://www.linkedin.com/in/stephenmccarthypa",
  },
  {
    name: "Doximity",
    description: "Clinician profile",
    href: "https://www.doximity.com/pub/stephen-mccarthy-pa-11423bed",
  },
  {
    name: "Lehigh Valley Wellness",
    description: "Practice website",
    href: "https://lehighwellness.org/",
  },
  {
    name: "National Provider Identifier Registry",
    description: "Federal provider identifier 1912308743",
    href: "https://npiregistry.cms.hhs.gov/provider-view/1912308743",
  },
  {
    name: "About.me",
    description: "Personal introduction and interests",
    href: "https://about.me/stephen_mccarthy_pa",
  },
]

export default function SourcesPage() {
  return (
    <>
      <section className="page-hero section-pad-sm">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Profiles" }]} />
          <p className="eyebrow">Profiles</p>
          <h1>Stephen McCarthy’s professional profiles.</h1>
          <p className="page-deck">
            Explore McCarthy’s writing, teaching projects and professional background. For state credentials,
            see the <Link className="text-link" href="/professional-record">licensure page</Link>.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell">
          <div className="section-heading compact">
            <h2>Writing and teaching</h2>
          </div>
          <div className="link-card-grid">
            {projects.map((entry) => (
              <a className="link-card" href={entry.href} key={entry.href} target="_blank" rel="noopener noreferrer">
                <span>
                  <strong>{entry.name}</strong>{" "}
                  <small>{entry.description}</small>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad-sm">
        <div className="shell">
          <div className="section-heading compact">
            <h2>Profiles and practice</h2>
          </div>
          <div className="link-card-grid">
            {profiles.map((profile) => (
              <a className="link-card" href={profile.href} key={profile.href} target="_blank" rel="noopener noreferrer">
                <span>
                  <strong>{profile.name}</strong>{" "}
                  <small>{profile.description}</small>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
