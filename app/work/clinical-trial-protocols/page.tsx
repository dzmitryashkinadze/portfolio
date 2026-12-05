import type { Metadata } from "next";
import DetailPage from "../../components/DetailPage";

const title = "GenAI for clinical trial protocols";
const summary = "At BASE Life Science, I coordinated and contributed to the development of an agentic GenAI platform that structures clinical trial protocols in USDM.";

export const metadata: Metadata = { title, description: summary };

const stages = [
  { title: "Protocol text", description: "Identify the relevant passage and retain its source location." },
  { title: "Extract", description: "Capture the visit, timing, and activity described in the passage." },
  { title: "Map to USDM", description: "Represent visits, timing, and activities as structured entities and relationships." },
  { title: "Validate and review", description: "Check structure and take ambiguous mappings back to the source." },
];

export default function ProtocolCaseStudy() {
  return (
    <DetailPage section="Selected work" anchor="/#projects" title={title} summary={summary}>
      <section className="section">
        <h2 className="section-title">From protocol text to structured data</h2>
        <figure className="mt-6">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map(({ title, description }, index) => (
              <li key={title} className="rounded-xl border border-line bg-panel p-5">
                <p className="font-semibold"><span className="mr-2 text-accent">{index + 1}.</span>{title}</p>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </li>
            ))}
          </ol>
          <figcaption className="mt-3 text-sm text-muted">Illustrative architecture for a protocol-to-USDM workflow.</figcaption>
        </figure>
      </section>
      <section className="section">
        <h2 className="section-title">A synthetic protocol example</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <blockquote className="rounded-xl border border-line bg-panel p-6">
            “At the Week 4 visit, collect a blood sample before dosing.”
          </blockquote>
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-xl border border-line bg-panel p-6">
            <dt className="text-muted">Visit</dt><dd>Week 4</dd>
            <dt className="text-muted">Activity</dt><dd>Blood sample collection</dd>
            <dt className="text-muted">Timing</dt><dd>Before dosing</dd>
          </dl>
        </div>
        <p className="mt-4 max-w-2xl text-muted">
          These simplified fields show what the mapping needs to preserve. “Before dosing” is a timing relationship, so it needs to stay attached to the collection activity.
        </p>
      </section>
      <section className="section">
        <h2 className="section-title">My role</h2>
        <p className="mt-4 max-w-2xl text-muted">
          I combined team coordination with hands-on development. The shared goal was to turn narrative protocol instructions into structured study definitions using the Unified Study Definitions Model (USDM).
        </p>
        <a href="/writing/jev-information-extraction" className="mt-5 inline-block font-semibold text-accent">Related writing · From text to a knowledge graph →</a>
      </section>
    </DetailPage>
  );
}
