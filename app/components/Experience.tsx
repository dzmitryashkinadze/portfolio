const roles = [
  {
    title: "Senior Data Science Consultant",
    company: "BASE Life Science",
    location: "Basel",
    period: "Jan 2026 – present",
    description: "Coordinate GenAI development and lead data engineering delivery on clinical trial platforms.",
  },
  {
    title: "NLP Engineer",
    company: "MDPI",
    location: "Basel",
    period: "Jul 2024 – Dec 2025",
    description: "Co-led development of a pipeline that increased data completeness by 10% across more than 50 million scientific profiles. Rewrote a database processing pipeline in Rust, cutting runtime from about a month to 30 minutes. Developed a transformer-based system that reduced spam volume threefold.",
  },
  {
    title: "Data Scientist",
    company: "Accenture",
    location: "Zürich",
    period: "May 2022 – Jun 2024",
    description: "Led a three-developer GenAI workstream for six months, developing five applications. Co-developed a patient–trial matching platform and built data pipelines for electronic health records.",
  },
  {
    title: "Research Assistant / PhD Candidate",
    company: "ETH Zürich",
    location: "Zürich",
    period: "May 2018 – Apr 2022",
    description: "Developed a statistical method to study correlated motion in proteins and published four first-author papers in bioinformatics.",
  },
];

export default function Experience(): React.JSX.Element {
  return (
    <section id="experience" className="shell section">
      <h2 className="section-title">Experience</h2>
      <ol className="mt-8 ml-1 border-l border-line">
        {roles.map(({ title, company, location, period, description }) => (
          <li key={company} className="relative grid gap-x-10 gap-y-2 pb-8 pl-6 last:pb-0 before:absolute before:top-2 before:-left-1 before:size-2 before:rounded-full before:bg-accent md:grid-cols-[12rem_minmax(0,1fr)]">
            <p className="text-sm text-muted">{period} · {location}</p>
            <div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm font-medium text-accent">{company}</p>
              <p className="mt-2 max-w-3xl text-muted">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
