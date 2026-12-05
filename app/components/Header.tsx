export default function Header(): React.JSX.Element {
  return (
    <header className="border-b border-line">
      <nav aria-label="Main navigation" className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
        <a href="#home" className="font-semibold tracking-tight">Dzmitry Ashkinadze</a>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted sm:gap-x-8">
          <li><a href="#projects">Work</a></li>
          <li><a href="#writing">Writing</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#about">Background</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
