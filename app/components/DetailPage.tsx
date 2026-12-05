import type { ReactNode } from "react";
import Link from "next/link";

export default function DetailPage({
  section,
  anchor,
  title,
  summary,
  children,
}: {
  section: string;
  anchor: string;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b border-line">
        <nav aria-label="Portfolio navigation" className="shell flex flex-wrap items-center justify-between gap-4 py-5">
          <Link href="/#home" className="font-semibold tracking-tight">Dzmitry Ashkinadze</Link>
          <Link href={anchor} className="text-sm text-accent">← {section}</Link>
        </nav>
      </header>
      <main className="shell">
        <article>
          <header className="py-12 sm:py-18">
            <h1 className="max-w-4xl text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{summary}</p>
          </header>
          {children}
        </article>
      </main>
    </>
  );
}
