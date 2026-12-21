import Image from "next/image"
import Link from "next/link"
import Breadcrumbs from "@/components/breadcrumbs"
import { createPageMetadata } from "@/lib/site-metadata"

export const metadata = createPageMetadata({
  title: "Writing",
  description:
    "Writing and interactive exercises by Stephen McCarthy on clinical AI evaluation, psychiatric diagnosis, clinical reasoning and evidence.",
  path: "/writing",
})

export default function WritingPage() {
  return (
    <>
      <section className="page-hero section-pad-sm">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Writing" }]} />
          <p className="eyebrow">Writing</p>
          <h1>Reading the evidence.</h1>
          <p className="page-deck">
            Clinical AI exercises, essays and guides about what a record, a diagnosis or a research finding can tell us.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="shell writing-list">
          <article className="article-card featured-article-card">
            <Image className="article-card-graphic" src="/appointment-review.png" alt="" width={1200} height={630} sizes="(max-width: 860px) 100vw, 42vw" />
            <div className="article-card-content">
              <div className="article-meta">
                <span>Clinical AI evaluation</span>
                <time dateTime="2026-12-21">December 21, 2026</time>
              </div>
              <h2><Link href="/writing/booked-or-attended">Booked or attended?</Link></h2>
              <p>Choose the final sentence in a handoff. Three versions of the same referral show why the source of a single word matters.</p>
              <Link className="text-link" href="/writing/booked-or-attended">Try the exercise <span aria-hidden="true">→</span></Link>
            </div>
          </article>
          <article className="article-card">
            <div className="article-card-content">
              <div className="article-meta"><span>Reading research</span><time dateTime="2026-10-08">October 8, 2026</time></div>
              <h2><Link href="/writing/how-to-read-health-claims-and-evidence">How to Read Health Claims and Evidence: Association, Causation, and Uncertainty</Link></h2>
              <p>A headline says the risk fell by half. How many fewer people had the outcome? Change the starting count or print all three comparisons. The guide also covers study design and uncertainty.</p>
              <Link className="text-link" href="/writing/how-to-read-health-claims-and-evidence#half-the-risk">Try the comparison <span aria-hidden="true">→</span></Link>
            </div>
          </article>

          <article className="article-card featured-article-card">
            <Image
              className="article-card-graphic"
              src="/mental-health-theology-og.png"
              alt="Mental Health Is the New Theology of the West producer briefing"
              width={1200}
              height={630}
              sizes="(max-width: 860px) 100vw, 42vw"
            />
            <div className="article-card-content">
              <div className="article-meta">
                <span>Producer briefing</span>
                <time dateTime="2026-07-23">July 23, 2026</time>
                <span>Video and source guide</span>
              </div>
              <h2>
                <Link href="/briefing/mental-health-theology">
                  Mental Health Is the New Theology of the West
                </Link>
              </h2>
              <p>
                A producer briefing that separates the reality of suffering from the claim that a diagnostic
                label explains it, with exhibits, the captioned final video, and linked source material.
              </p>
              <div className="tag-row" aria-label="Topics">
                <span>Diagnostic reification</span>
                <span>Mental-health culture</span>
                <span>Clinical reasoning</span>
              </div>
              <Link className="text-link" href="/briefing/mental-health-theology">
                Read the producer briefing <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          <article className="article-card featured-article-card">
            <Image
              className="article-card-graphic"
              src="/evidence-map.svg"
              alt="Diagram connecting observed facts, source records, classification, and independent evidence to a clinical question"
              width={960}
              height={620}
              sizes="(max-width: 860px) 100vw, 42vw"
            />
            <div className="article-card-content">
              <div className="article-meta">
                <span>Psychiatric ontology</span>
                <time dateTime="2026-07-19">July 19, 2026</time>
              </div>
              <h2>
                <Link href="/writing/audhd-psychiatric-ontology">
                  AuDHD, psychiatric ontology, and the difference between naming and explaining
                </Link>
              </h2>
              <p>
                AuDHD is shorthand for autism and ADHD occurring together. It does not, by itself, establish a third disease entity or a causal mechanism.
                The article develops a broader argument: a diagnosis may classify a symptom pattern, but the label alone cannot explain the symptoms used to create it.
              </p>
              <div className="tag-row" aria-label="Topics">
                <span>AuDHD</span>
                <span>Diagnosis</span>
                <span>Reification</span>
                <span>Clinical reasoning</span>
              </div>
              <Link className="text-link" href="/writing/audhd-psychiatric-ontology">
                Read the essay <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
