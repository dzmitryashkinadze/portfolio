import Image from "next/image";

export default function Banner(): React.JSX.Element {
  return (
    <section id="home" className="shell grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,0.54fr)] lg:gap-20">
      <div>
        <h1 className="mb-4 font-mono text-sm font-medium tracking-wide text-accent">
          Dzmitry Ashkinadze
        </h1>
        <p className="max-w-[16ch] text-[clamp(2.4rem,5.4vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.055em]">
          Leading AI and data engineering delivery in life sciences
        </p>
        <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">
          Senior Data Science Consultant at BASE Life Science. I coordinate GenAI
          development and lead data engineering delivery for clinical trial operations.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a className="action bg-accent text-background" href="#projects">View selected work</a>
          <a className="action border border-line" href="#contact">Get in touch</a>
        </div>
        <p className="mt-6 text-sm text-muted">Basel, Switzerland · Swiss Permit C</p>
      </div>
      <div className="portrait mx-auto w-full max-w-80 overflow-hidden rounded-2xl border border-line bg-panel md:max-w-none">
        <Image
          src="/assets/me.png"
          alt="Portrait of Dzmitry Ashkinadze"
          width={976}
          height={1092}
          className="aspect-square w-full object-contain object-bottom"
          preload
        />
      </div>
    </section>
  );
}
