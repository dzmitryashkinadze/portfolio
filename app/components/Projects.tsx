const assignments = [
  {
    role: "Team coordination & development",
    title: "GenAI for clinical trial protocols",
    href: "/work/clinical-trial-protocols",
    description:
      "Coordinated and contributed to the development of an agentic GenAI platform that converts clinical trial protocols into Unified Study Definitions Model (USDM) format for a large pharmaceutical company.",
  },
  {
    role: "Data engineering team lead",
    title: "Early detection of clinical trial deviations",
    href: "/work/clinical-trial-deviations",
    description:
      "Led the data engineering team building a platform designed to detect operational deviations earlier in clinical trials for a major US pharmaceutical company.",
  },
];

export default function Projects(): React.JSX.Element {
  return (
    <section id="projects" className="shell section">
      <h2 className="section-title">Selected work</h2>
      <p className="mt-2 text-muted">Client assignments at BASE Life Science</p>
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {assignments.map(({ role, title, description, href }) => (
          <article key={title} className="relative rounded-2xl border border-line border-t-accent/60 bg-panel p-6 has-[a:hover]:border-accent sm:p-8">
            <p className="text-sm font-medium text-accent">{role}</p>
            <h3 className="mt-3 max-w-[25ch] text-2xl leading-tight font-semibold tracking-tight">{title}</h3>
            <p className="mt-4 text-muted">{description}</p>
            {href && (
              <a href={href} aria-label={`Read the case study: ${title}`} className="mt-5 inline-block text-sm font-semibold text-accent after:absolute after:inset-0">
                Read case study →
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
