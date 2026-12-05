import type { Metadata } from "next";
import DetailPage from "../../components/DetailPage";

const title = "Early detection of clinical trial deviations";
const summary = "A data engineering case study on getting trial operations signals to the people who can act on them.";

export const metadata: Metadata = { title, description: summary };

export default function DeviationsCaseStudy() {
  return (
    <DetailPage section="Selected work" anchor="/#projects" title={title} summary={summary}>
      <div className="-mt-4 max-w-[66ch] space-y-6 pb-20 text-lg leading-relaxed text-muted">
        <p>
          A clinical trial protocol defines what should happen during a study and when. Trial operations teams need to know when a visit or activity may fall outside those expectations while they still have time to investigate or intervene. That can be hard to see when the visit schedule and the record of what happened arrive from different sources or update at different times.
        </p>
        <p>
          At BASE Life Science, I led the data engineering team building a platform for a major pharmaceutical company to detect potential operational deviations earlier in clinical trials. The team’s delivery goal was to turn incoming operational data into signals that a study team could review and trace back to the underlying records.
        </p>
        <h2 id="technical-approach" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          Designing the data product
        </h2>
        <p>
          We started with the future data consumers. Together we defined which signals they wanted to see, what should trigger each signal, and what evidence they would need to act on it. For a visit-timing signal, for example, that means agreeing on the expected window, when a visit should be flagged, and how the signal should treat late-arriving records.
        </p>
        <p>
          We then worked with the pharmaceutical company’s clinical data subject matter experts to turn each signal into a source-to-target mapping. We identified the key source tables and fields, agreed on how records should join, and specified the SQL transformations that would produce the target fields and flags. In the visit example, the mapping would bring together the expected window and the observed visit record, then apply the timing rule the consumers agreed to.
        </p>
        <figure id="data-product-diagram" className="my-10" aria-labelledby="deviation-caption">
          <div className="rounded-xl bg-[#f6f9fc] p-3 text-[#21394c] sm:p-6">
            <div className="mx-auto w-fit rounded-md border border-[#4d7392] bg-white px-5 py-2 text-center">
              <p className="text-sm font-semibold">Data owner</p>
              <p className="text-xs">Accountability and decisions</p>
            </div>
            <div aria-hidden="true" className="mx-auto h-4 w-px bg-[#4d7392]" />

            <div className="grid grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1fr)_2.25rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)_4rem_minmax(0,1fr)]">
              <div aria-hidden="true" className="col-start-1 row-start-1 ml-[50%] border-l border-t border-[#4d7392]" />
              <div aria-hidden="true" className="col-span-3 col-start-2 row-start-1 h-4 border-t border-[#4d7392] bg-[linear-gradient(#4d7392,#4d7392)] bg-[length:1px_100%] bg-center bg-no-repeat" />
              <div aria-hidden="true" className="col-start-5 row-start-1 mr-[50%] border-r border-t border-[#4d7392]" />

              <p className="col-start-1 row-start-2 py-1.5 text-center text-[0.625rem] leading-tight sm:text-xs">Source stewardship</p>
              <p className="col-start-3 row-start-2 py-1.5 text-center text-[0.625rem] leading-tight sm:text-xs">Product approval</p>
              <p className="col-start-5 row-start-2 py-1.5 text-center text-[0.625rem] leading-tight sm:text-xs">Access approval</p>

              <div className="col-start-1 row-start-3 rounded-md border border-[#7798b1] bg-white px-1.5 py-3 text-center sm:px-3">
                <p className="text-xs leading-tight font-semibold sm:text-sm">Data source</p>
                <p className="mt-2 text-[0.625rem] leading-snug sm:text-xs">Clinical tables and keys</p>
              </div>
              <div className="col-start-2 row-start-3 self-center text-center text-[0.625rem] leading-tight sm:text-xs">
                <p>Records</p>
                <div aria-hidden="true" className="relative mt-1.5 mr-1 h-px bg-[#4d7392] after:absolute after:-top-[3px] after:right-0 after:size-[7px] after:rotate-45 after:border-t after:border-r after:border-[#4d7392]" />
              </div>
              <div className="col-start-3 row-start-3 rounded-md border border-[#315d80] bg-[#dcebf7] px-1.5 py-3 text-center sm:px-3">
                <p className="text-xs leading-tight font-semibold sm:text-sm">Data product</p>
                <p className="mt-2 text-[0.625rem] leading-snug sm:text-xs">SQL mapping and orchestration</p>
              </div>
              <div className="col-start-4 row-start-3 self-center text-center text-[0.625rem] leading-tight sm:text-xs">
                <p>Signals</p>
                <div aria-hidden="true" className="relative mt-1.5 mr-1 h-px bg-[#4d7392] after:absolute after:-top-[3px] after:right-0 after:size-[7px] after:rotate-45 after:border-t after:border-r after:border-[#4d7392]" />
              </div>
              <div className="col-start-5 row-start-3 rounded-md border border-[#7798b1] bg-white px-1.5 py-3 text-center sm:px-3">
                <p className="text-xs leading-tight font-semibold sm:text-sm">Data consumers</p>
                <p className="mt-2 text-[0.625rem] leading-snug sm:text-xs">Trial operations review</p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-[#b8cddd] overflow-hidden rounded-md border border-[#a9c0d2] bg-[#eaf2f8] text-xs">
              <div className="grid gap-1 px-3 py-2 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">Data governance</dt>
                <dd>Access, security, retention and backups</dd>
              </div>
              <div className="grid gap-1 px-3 py-2 sm:grid-cols-[9rem_1fr]">
                <dt className="font-semibold">Data provenance</dt>
                <dd>Lineage, pipeline logs and audit trail</dd>
              </div>
            </dl>
          </div>
          <figcaption id="deviation-caption" className="mt-3 text-sm">
            Data governance and provenance span the full flow, from source records to the signals reviewed by trial operations.
          </figcaption>
        </figure>
        <h2 id="provenance-and-governance" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          Defining provenance and governance
        </h2>
        <p>
          We worked with the pharmaceutical company to define how a signal could be traced back to its source. The provenance requirements covered lineage from source tables through transformations to the output, pipeline logs that capture the status of each run, and an audit trail that records changes to the data product.
        </p>
        <p>
          We also defined the governance requirements with the company. Those covered who could access the data and how access was logged, which security controls applied, and how the data should be retained, backed up, and recovered.
        </p>
        <h2 id="delivery" className="pt-3 text-2xl font-semibold tracking-tight text-foreground">
          Building and orchestrating the pipelines
        </h2>
        <p>
          I led the data engineering team in building the product to the agreed specification. That meant implementing the SQL transformations, orchestrating them around upstream data availability and dependencies, and checking the resulting signals against the definitions agreed with consumers. The source-to-target mapping, provenance requirements, and governance controls all informed what the team had to deliver.
        </p>
      </div>
    </DetailPage>
  );
}
