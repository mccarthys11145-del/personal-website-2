import Breadcrumbs from "@/components/breadcrumbs"
import { createPageMetadata } from "@/lib/site-metadata"

export const metadata = createPageMetadata({
  title: "Physician Assistant Licensure",
  description: "Find the state registers for the physician assistant credentials of Stephen Thomas McCarthy in Pennsylvania and Utah.",
  path: "/professional-record",
})

export default function ProfessionalRecordPage() {
  return (
    <>
      <header className="page-hero section-pad-sm">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Licensure" }]} />
          <p className="eyebrow">Professional record</p>
          <h1>Physician assistant licensure</h1>
          <p className="page-deck">
            Search the Pennsylvania and Utah registers under Stephen Thomas McCarthy for current license status.
            The dates below are a snapshot of the state records.
          </p>
        </div>
      </header>
      <section className="section-pad">
        <div className="shell">
          <div className="section-heading compact"><h2>State licensing records</h2></div>
          <div className="link-card-grid">
            <a className="link-card" href="https://www.pa.gov/services/dos/verify-a-professional-or-occupational-license">
              <span>
                <strong>Pennsylvania</strong>{" "}
                <small>Medical physician assistant license MA057132. The state showed an active license through December 31, 2028, when checked on December 21, 2026.</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="link-card" href="https://secure.utah.gov/llv/search/index.html">
              <span>
                <strong>Utah</strong>{" "}
                <small>Physician assistant license 14178827-1206. Utah showed an active license through May 31, 2028, when checked on December 21, 2026.</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p style={{ maxWidth: "62ch", marginTop: "2rem" }}>
            National board certification has a separate renewal cycle. Use the{" "}
            <a className="text-link" href="https://portal.nccpa.net/verifypac">NCCPA verification service</a> to
            check current certification by name.
          </p>
        </div>
      </section>
    </>
  )
}
