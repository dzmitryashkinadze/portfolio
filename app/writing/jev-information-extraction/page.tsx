import type { Metadata } from "next";
import DetailPage from "../../components/DetailPage";

const title = "From text to a knowledge graph with Jev";
const summary = "A companion to my Level Up Coding tutorial on combining spaCy with typed model decisions to extract entities and relationships.";

export const metadata: Metadata = { title, description: summary };

export default function JevWritingPage() {
  return (
    <DetailPage section="Writing" anchor="/#writing" title={title} summary={summary}>
      <section className="section">
        <h2 className="section-title">Where the model fits</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl border border-line bg-panel p-5">
            <p className="font-semibold">1. Find candidates</p>
            <p className="mt-2 text-sm text-muted">spaCy proposes possible entities and records their positions in the text.</p>
          </li>
          <li className="rounded-xl border border-line bg-panel p-5">
            <p className="font-semibold">2. Check the evidence</p>
            <p className="mt-2 text-sm text-muted">Jev assigns an allowed type to each candidate or rejects it, then assesses whether the text supports a relationship between eligible pairs.</p>
          </li>
          <li className="rounded-xl border border-line bg-panel p-5">
            <p className="font-semibold">3. Build the graph</p>
            <p className="mt-2 text-sm text-muted">Python applies the relationship threshold and creates typed nodes and edges with Pydantic.</p>
          </li>
        </ol>
      </section>
      <section className="section">
        <h2 className="section-title">What makes it into the graph?</h2>
        <p className="mt-4 max-w-2xl text-muted">
          Only Mary likes pink among Mary, Jane, and Alex. The other two like blue. Jack’s preference for brown is unknown.
        </p>
        <figure className="mt-6 max-w-xl">
          <ul className="divide-y divide-line rounded-xl border border-line bg-panel px-5" aria-label="Relationships produced by the example">
            {[["Mary", "Pink"], ["Jane", "Blue"], ["Alex", "Blue"]].map(([person, color]) => (
              <li key={person} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3">
                <span className="font-semibold">{person}</span>
                <span className="font-mono text-sm text-accent">LIKES →</span>
                <span className="text-right">{color}</span>
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 text-sm text-muted">
            The model must resolve “the other two” to Jane and Alex. Jack and brown can appear as nodes, while the uncertain relationship produces no edge.
          </figcaption>
        </figure>
      </section>
      <nav aria-label="Further reading" className="section flex flex-wrap gap-x-8 gap-y-3 font-semibold text-accent">
        <a href="https://levelup.gitconnected.com/extract-information-from-text-using-jev-from-typesafeai-tutorial-ac940d06af0a">Read the full tutorial →</a>
        <a href="/work/clinical-trial-protocols">Related case study · Clinical trial protocols →</a>
      </nav>
    </DetailPage>
  );
}
