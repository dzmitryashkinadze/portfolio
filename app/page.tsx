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
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}
