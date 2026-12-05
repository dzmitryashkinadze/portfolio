import Header from "./components/Header";
import Banner from "./components/Banner";
import Experience from "./components/Experience";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home(): React.JSX.Element {
  return (
    <>
      <Header />
      <main>
        <Banner />
        <Projects />
        <section id="writing" className="shell section">
          <h2 className="section-title">Writing</h2>
          <a href="/writing/jev-information-extraction" className="mt-7 block max-w-2xl rounded-2xl border border-line border-t-accent/60 bg-panel p-6 hover:border-accent hover:no-underline sm:p-8">
            <h3 className="text-2xl leading-tight font-semibold tracking-tight">From text to a knowledge graph with Jev</h3>
            <p className="mt-3 text-muted">How spaCy, Jev, and a schema turn ambiguous prose into entities and relationships.</p>
            <p className="mt-5 text-sm font-semibold text-accent">Read the feature →</p>
          </a>
        </section>
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}
