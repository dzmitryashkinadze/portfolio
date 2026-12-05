import type { Metadata } from "next";
import DetailPage from "../../components/DetailPage";

const title = "GenAI for clinical trial protocols";
const summary = "An agentic extraction pipeline that turns clinical trial protocols into structured study definitions.";

export const metadata: Metadata = { title, description: summary };

export default function ProtocolCaseStudy() {
  return (
    <DetailPage section="Selected work" anchor="/#projects" title={title} summary={summary}>
      <div className="-mt-4 max-w-[66ch] space-y-6 pb-20 text-lg leading-relaxed text-muted">
        <p>
          Clinical experts write trial protocols to describe who can take part in a study, which visits participants need to attend, and what happens at each visit. Those details can be spread across prose, tables, and footnotes. As teams prepare study information for a drug submission, one step is to represent those details in a structured format. The Unified Study Definitions Model (USDM) gives teams a common way to represent elements such as eligibility criteria, visits, and study activities.
        </p>
        <p>
          Building that structured study definition by hand means finding the relevant passages, interpreting them, and entering the results into dedicated software. A single visit can require several lookups. The schedule may tell you when it takes place, while a footnote specifies when an activity must happen relative to dosing. At BASE Life Science, I coordinated and contributed to the development of an end-to-end GenAI pipeline to streamline that extraction work.
        </p>
        <h2 id="technical-approach" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          How the extraction works
        </h2>
        <p>
          The pipeline first splits the protocol into sections and indexes them for retrieval. The extraction agent then iterates through the USDM object types. For each type, it uses the expected attributes to determine which sections to retrieve and what information to extract. A visit and an eligibility criterion call for different evidence, even when both come from the same document.
        </p>
        <p>
          For a visit, the schedule of activities might provide the visit name and timing, while an associated footnote qualifies an activity. Consider a synthetic example. A schedule lists a blood draw at Week 4, and a footnote says it must happen before dosing. The candidate extraction needs to preserve the visit, the activity, and the ordering. Keeping the relevant passages with the candidate makes it possible to check each part.
        </p>
        <h2 id="agentic-validation" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          Agentic validation with an LLM judge
        </h2>
        <p>
          The validation stage gives an LLM a different task from extraction. The judge receives the candidate USDM attributes, the protocol passages used as evidence, and criteria for checking the result. It looks for unsupported values, contradictions, and missing qualifiers. In the Week 4 example, it could flag a candidate that correctly identifies the blood draw but drops the instruction to collect it before dosing.
        </p>
        <p>
          The judge returns a verdict with a short reason tied to the source. Supported candidates proceed to assembly. If the evidence is incomplete or conflicting, the agent can retrieve more context and retry the extraction, or flag the case for review. A schema check covers a different question by checking the shape of the resulting object. A correctly shaped object can still misrepresent the protocol, so the evidence check remains important.
        </p>
        <figure id="conversion-diagram" className="my-9" aria-labelledby="extraction-caption">
          <div className="rounded-lg bg-[#f8fafc] px-4 py-6 text-center text-sm text-[#253747] sm:px-6">
            <p className="mb-5 text-lg font-semibold text-[#183d5b]">Clinical protocol to USDM</p>
            <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1.15fr_auto_1.15fr_auto_1fr]">
              <div className="rounded-lg border border-[#527b9a] bg-[#eaf2fa] px-2 py-3">
                <p className="font-semibold">Source clinical protocol</p>
                <p className="mt-1 text-xs">Split and index sections</p>
              </div>
              <div aria-hidden="true" className="font-sans text-xl text-[#466477]">
                <span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span>
              </div>
              <div className="rounded-lg border border-[#527b9a] bg-[#eaf2fa] px-2 py-3">
                <p className="font-semibold">Extractor agent</p>
                <p className="mt-1 text-xs">Retrieve evidence and extract one USDM object type</p>
              </div>
              <div aria-hidden="true" className="font-sans text-xl text-[#466477]">
                <span className="sm:hidden">↕</span><span className="hidden sm:inline">⇄</span>
              </div>
              <div className="rounded-lg border-2 border-[#315d80] bg-[#cfe1f1] px-2 py-3">
                <p className="font-semibold text-[#183d5b]">Agentic validator</p>
                <p className="mt-1 text-xs">LLM judge checks objects and returns feedback</p>
              </div>
              <div aria-hidden="true" className="font-sans text-xl text-[#466477]">
                <span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span>
              </div>
              <div className="rounded-lg border border-[#527b9a] bg-[#eaf2fa] px-2 py-3">
                <p className="font-semibold">Assembly</p>
                <p className="mt-1 text-xs">Combine validated objects into the USDM study definition</p>
              </div>
              <div className="sm:col-start-3">
                <p aria-hidden="true" className="mb-1 hidden font-sans text-xl text-[#466477] sm:block">↕</p>
                <div className="rounded-lg border border-dashed border-[#527b9a] bg-[#eaf2fa] px-2 py-3">
                  <p className="font-semibold">USDM object storage</p>
                  <p className="mt-1 text-xs">Extractor looks up previously extracted objects between invocations</p>
                </div>
              </div>
            </div>
          </div>
          <figcaption id="extraction-caption" className="mt-3 text-sm">
            The extractor sends candidate objects to the validator and revises them using its feedback. Previously extracted objects are available to later extractor invocations. Validated objects proceed to assembly.
          </figcaption>
        </figure>
        <h2 id="storage-and-assembly" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          USDM object storage and assembly
        </h2>
        <p>
          The pipeline stores extracted USDM objects between invocations. When the extractor moves on to another object type, it can look up objects from earlier passes and reuse their references. In the Week 4 example, an activity extraction can refer to the visit already recorded for Week 4. The protocol remains the source for the activity and its timing.
        </p>
        <p>
          The assembly stage brings the validated objects into one USDM study definition. It connects references between objects, such as a scheduled activity and its associated visit, and checks the assembled structure against the USDM schema. This is where the individual extractions become a single representation of the study.
        </p>
      </div>
    </DetailPage>
  );
}
