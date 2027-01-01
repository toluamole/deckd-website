import type { ReactNode } from "react";
import { CONTACT_EMAIL } from "./contact";
import { Footer } from "./footer";
import { Header } from "./header";

export type Section = { id: string; title: string; body: ReactNode };

export function Mail() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium break-words text-ink underline underline-offset-4">
      {CONTACT_EMAIL}
    </a>
  );
}

export function List({ children }: { children: ReactNode }) {
  return (
    <ul className="flex list-disc flex-col gap-2.5 pl-5 marker:text-quiet [&_b]:font-semibold [&_b]:text-ink">
      {children}
    </ul>
  );
}

type DocumentProps = {
  /** Two lines, the second one lighter. */
  title: [string, string];
  intro: string;
  /** What it is, and since when. */
  label: string;
  /** Between the title and the sections. */
  children?: ReactNode;
  sections: Section[];
};

/** A page of plain words with a list of its sections beside it: privacy and terms. */
export function Document({ title, intro, label, children, sections }: DocumentProps) {
  return (
    <main className="flex flex-col bg-white">
      <Header />
      <div className="flex flex-col items-center gap-5 px-5 pt-8 text-center lg:gap-[26px] lg:pt-[52px]">
        <h1 className="flex flex-col text-[44px] leading-[48px] font-medium tracking-[-0.04em] lg:text-[84px] lg:leading-[90px]">
          <span>{title[0]}</span>
          <span className="text-fade">{title[1]}</span>
        </h1>
        <p className="max-w-[560px] text-lg leading-[27px] text-quiet lg:text-[21px] lg:leading-[31px]">
          {intro}
        </p>
        <p className="text-[15px] leading-5 text-quiet">{label}</p>
      </div>

      {children}

      <div className="mx-auto flex w-full max-w-[1120px] gap-16 px-5 pt-14 pb-24 lg:px-0 lg:pt-24 lg:pb-[140px]">
        <nav aria-label="On this page" className="sticky top-10 hidden w-[240px] shrink-0 self-start lg:block">
          <ul className="flex flex-col gap-3 text-[15px] leading-5 text-quiet">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-ink">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-12 lg:gap-16">
          {sections.map(({ id, title, body }) => (
            <section
              key={id}
              id={id}
              className="flex max-w-[720px] scroll-mt-8 flex-col gap-4 text-[17px] leading-[27px] text-quiet-strong [&_h3]:pt-2 [&_h3]:font-semibold [&_h3]:text-ink"
            >
              <h2 className="text-[26px] leading-8 font-medium tracking-[-0.025em] text-ink lg:text-[32px] lg:leading-10">
                {title}
              </h2>
              {body}
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
