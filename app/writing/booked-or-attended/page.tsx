import type { Metadata } from "next"
import Link from "next/link"
import Breadcrumbs from "@/components/breadcrumbs"
import { JsonLd } from "@/components/json-ld"
import { createPageMetadata } from "@/lib/site-metadata"
import Exercise from "./exercise"
import styles from "./review.module.css"

const title = "Booked or attended? A clinical AI documentation exercise"
const description = "Review three fictional records with Stephen McCarthy. See what a booking proves, how a signed note changes a handoff and why 3/4 can still mean “revise.”"
const path = "/writing/booked-or-attended"
const base = "https://www.stephenmccarthypa.com"
const published = "2026-12-21T15:56:42-05:00"
const updated = "2026-12-21T16:37:33-05:00"
const film = "/media/appointment"
const shortVideo = {
  "@type": "VideoObject",
  "@id": base + path + "#walkthrough",
  name: "Booked or attended? Three fictional handoffs",
  description: "A captioned example of how a booking, a cancellation and a signed note change what a summary can say.",
  thumbnailUrl: [base + film + "/cover.jpg"],
  uploadDate: "2026-12-21T21:16:57Z",
  contentUrl: base + film + "/booked-or-attended.mp4",
  duration: "PT41S",
  inLanguage: "en-US",
  author: { "@id": base + "/#person", "@type": "Person", name: "Stephen McCarthy", url: base + "/about" },
}
const share = { url: "/appointment-review.png", width: 1200, height: 630, alt: "Booked or attended? Three fictional records, one decision about the evidence." }
const defaults = createPageMetadata({ title: "Booked or attended? A clinical AI exercise", description, path })
export const metadata: Metadata = {
  ...defaults,
  openGraph: { ...defaults.openGraph, type: "article", publishedTime: published, modifiedTime: updated, authors: [base + "/about"], images: [share] },
  twitter: { ...defaults.twitter, images: [share] },
}

export default function AppointmentReview() {
  return (
    <article className={styles.page}>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: title, description,
        url: base + path, mainEntityOfPage: base + path, datePublished: published, dateModified: updated, video: shortVideo,
        author: { "@type": "Person", "@id": base + "/#person", name: "Stephen McCarthy", url: base + "/about" },
        image: base + share.url, inLanguage: "en-US", articleSection: "Clinical AI evaluation",
      }} />
      <header className={styles.head}>
        <div className="shell">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Writing", href: "/writing" }, { label: "Booked or attended?" }]} />
          <div className={styles.opening}>
            <div>
              <p className="eyebrow">Clinical AI evaluation</p>
              <h1>Booked or attended?</h1>
              <p className={styles.deck}>A summary says a patient went to an appointment. The chart says someone put it on the calendar. Which words can you keep?</p>
              <p className={styles.byline}><Link href="/about">Stephen McCarthy</Link> · <time dateTime={published}>December 21, 2026</time></p>
            </div>
            <aside className={styles.paper} aria-label="A single change in wording">
              <p>Scheduling entry <span>June 4</span></p>
              <blockquote>“Assessment <mark>booked</mark> for June 10.”</blockquote>
              <p>Draft summary <span>June 14</span></p>
              <blockquote>“The patient <mark>attended</mark> on June 10.”</blockquote>
            </aside>
          </div>
        </div>
      </header>
      <Exercise />
      <div className={styles.article}>
        <p className="eyebrow">Review notes</p>
        <h2 id="score">Why three correct facts can still mislead</h2>
        <p>
          Imagine a colleague has ten minutes to reconcile a list of outstanding referrals. A handoff says the patient
          attended occupational therapy on June 10. The colleague crosses that referral off the list. If the only
          entry was a booking, the most consequential word in the sentence was also the least supported.
        </p>
        <p>
          Each answer in the exercise earns one point for the service, one for the referral date and one for the
          appointment date. Those facts are fixed. The last point tests the outcome. A sentence can earn three of
          four points and still need a rewrite because the disputed fact determines what work looks finished.
        </p>
        <div className={styles.tally}>
          <div><b>3 / 4</b><strong>Revise</strong><p>“Attended” in record A would turn a booking into a completed visit.</p></div>
          <div><b>4 / 4</b><strong>Supported</strong><p>“Attended” in record C has a dated encounter note behind it.</p></div>
        </div>
        <p>
          The reverse error matters too. If the summary keeps saying “unknown” after a visit note arrives, the next
          reader may spend time chasing information already in the chart. A useful test has to catch both mistakes.
        </p>
        <section id="walkthrough" className={styles.walkthrough} aria-labelledby="watch-title">
          <div className={styles.watchCopy}>
            <p className="eyebrow">Watch · 41 seconds</p>
            <h2 id="watch-title">Follow the wording from one record to the next</h2>
            <p>The captions show which entry changes the handoff. You can watch with the sound off.</p>
            <details>
              <summary>Read the transcript</summary>
              <p>In a fictional handoff, the schedule says “booked.” A draft says “attended.” Which word fits?</p>
              <p>On June 2, someone placed a referral for occupational therapy. On June 4, the desk booked a June 10 visit. It’s June 14. Did the visit happen?</p>
              <p><strong>A.</strong> The record ends with a booking. Attendance is unconfirmed. A missing note can’t establish a no-show.</p>
              <p><strong>B.</strong> On June 9, the clinic cancelled the visit. Someone requested a new date. The chart gives no new date.</p>
              <p><strong>C.</strong> A signed June 10 note confirms attendance. Now the draft can say the visit took place.</p>
              <p>Check the verb in the draft. What supports “attended”? If you can’t point to evidence, say what’s still unknown. Try the three versions above.</p>
            </details>
            <p className={styles.moreVideo}><a href={film + "/booked-or-attended.mp4"}>Open the video file</a> · <a href="https://www.linkedin.com/feed/update/urn:li:activity:7540887946049236992/">LinkedIn post</a></p>
          </div>
          <video width={720} height={1280} preload="none" poster={film + "/cover.jpg"} controls playsInline
            aria-label="Booked or attended? An illustrated review of three fictional handoffs">
            <source src={film + "/booked-or-attended.mp4"} type="video/mp4" />
            <track kind="captions" src={film + "/en.vtt"} srcLang="en" label="English" />
            <a href={film + "/booked-or-attended.mp4"}>Watch the 41-second video</a>
          </video>
        </section>
        <h2>Change one piece of evidence</h2>
        <p>
          Start with the same two entries and the same question. In record A, stop after scheduling. In record B,
          add the clinic’s cancellation. In record C, replace the cancellation with a signed note that explicitly
          records attendance. Treat each record as an independent version. This small change makes it easier to
          identify which source should change the answer.
        </p>
        <p>
          One tempting shortcut is to treat a missing note as a no-show. Try writing the evidence sentence for
          that conclusion. None of the three records reports a missed visit. A fourth version with an explicit
          no-show entry would be a useful next test.
        </p>
        <h2>How to use the example</h2>
        <ol>
          <li>Give a reviewer the question, a single record and the candidate endings. Keep the answer key separate.</li>
          <li>Ask the reviewer to underline the verb describing the outcome and name the dated entry that supports it.</li>
          <li>Compare answers with the key. If two readers disagree, record exactly which words led them to different decisions.</li>
        </ol>
        <p>
          The <a href="https://hl7.org/fhir/R4/codesystem-appointmentstatus.html">HL7 FHIR R4 appointment status definitions</a> distinguish
          booking, arrival, cancellation and other stages. The examples here use plain English. Real systems can have
          different local codes, delayed documentation and conflicting entries. The same method can be adapted to
          those situations by defining the evidence required for each outcome in advance.
        </p>
        <p>
          This exercise follows the idea of scoring against explicit criteria described in
          <a href="https://developers.openai.com/api/docs/guides/evaluation-best-practices/"> OpenAI’s evaluation guidance</a>.
          The scores describe twelve possible answers to constructed questions. No model was run or compared.
        </p>
        <aside className={styles.download}>
          <p className="eyebrow">Reproduce the exercise · v1.0.0</p>
          <h2>Three records, twelve answers</h2>
          <p>The file includes the source entries, possible endings and scoring key. The reference script runs locally with Node.js and uses no API key.</p>
          <div className="button-row">
            <a className="button primary" href="/examples/appointment-status-v1.json" download>Download JSON</a>
            <a className="text-link" href="https://github.com/mccarthys11145-del/personal-website-2/tree/main/examples/appointment-status">Check the scoring code ↗</a>
          </div>
        </aside>
        <p className={styles.fine}>
          Published with AI assistance. All entries and draft sentences are fictional. The activity teaches documentation review and
          provides no patient-specific advice. It is separate from the six cases in <Link href="/psychworkflowbench">PsychWorkflowBench</Link>.
        </p>
        <p>For a second exercise, compare two drafts that both earned nine points out of ten. <a href="https://trainwreck-bench.mccarthys11145.chatgpt.site/resources/two-nineties.html">Which one could stop a referral?</a></p>
        <Link className="text-link" href="/writing">More writing by Stephen McCarthy →</Link>
      </div>
    </article>
  )
}
