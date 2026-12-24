import { RichText } from "./RichText";
import type { Block, Question, Section } from "../lib/page-schemas";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-body text-ash">
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-body text-carbon">
              <span aria-hidden="true" className="mt-2.5 h-[3px] w-4 shrink-0 -skew-x-[20deg] bg-red" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-5">
          {block.items.map((item, i) => (
            <li key={item.title} className="flex gap-4">
              <span className="w-8 shrink-0 font-display text-3xl font-extrabold leading-none text-red">{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl font-bold leading-none text-carbon">{item.title}</h3>
                <p className="mt-2 text-body text-ash">
                  <RichText text={item.body} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "quote":
      return (
        <figure className="border-l-4 border-thunder pl-6">
          <blockquote className="text-body text-carbon">“{block.text}”</blockquote>
          <figcaption className="mt-3 text-sm text-ash">{block.by}</figcaption>
        </figure>
      );
    case "table":
      return (
// On a phone every row becomes a small list with its column names; from 640 px on it is a normal table.
        <table className="block w-full border-collapse text-left sm:table">
          <thead className="hidden sm:table-header-group">
            <tr className="border-b-2 border-carbon">
              {block.head.map((cell) => (
                <th
                  key={cell}
                  scope="col"
                  className="py-3 pr-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-carbon"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="block border-t-2 border-carbon sm:table-row-group sm:border-t-0">
            {block.rows.map((row) => (
              <tr key={row[0]} className="block border-b border-line py-4 align-top sm:table-row sm:py-0">
                <th scope="row" className="block font-display text-2xl font-bold leading-none text-carbon sm:table-cell sm:py-4 sm:pr-4 sm:text-xl sm:leading-normal">
                  {row[0]}
                </th>
                {row.slice(1).map((cell, i) => (
                  <td
                    key={cell}
                    data-label={block.head[i + 1]}
                    className="mt-3 block text-body text-ash before:block before:font-display before:text-sm before:font-bold before:uppercase before:tracking-[0.1em] before:text-carbon before:content-[attr(data-label)] sm:mt-0 sm:table-cell sm:py-4 sm:pr-4 sm:before:hidden"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}

const h2 = "font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[0.98] text-carbon";

/** Heading left, text right on a wide screen (same pattern as /about). For city and sport pages. */
export function SplitSections({ sections }: { sections: Section[] }) {
  return (
    <div className="mx-auto max-w-[1200px] space-y-14">
      {sections.map((section) => (
        <div key={section.heading} className="rule-tick grid gap-6 pt-8 lg:grid-cols-2 lg:gap-10">
          <h2 className={h2}>{section.heading}</h2>
          <div className="min-w-0 space-y-5">
            {section.blocks.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** One reading column, for guides. */
export function ArticleSections({ sections }: { sections: Section[] }) {
  return (
    <div className="space-y-12">
      {sections.map((section) => (
        <div key={section.heading} className="space-y-5">
          <h2 className={h2}>{section.heading}</h2>
          {section.blocks.map((block, i) => (
            <BlockView key={i} block={block} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Fold-out questions, same look as "Questions principals ask" on /schools. */
export function Questions({ questions }: { questions: Question[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {questions.map((item) => (
        <details key={item.question} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-2xl font-bold leading-tight text-carbon">
            {item.question}
            <span aria-hidden="true" className="mt-1 shrink-0 text-red transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-body text-ash">
            <RichText text={item.answer} />
          </p>
        </details>
      ))}
    </div>
  );
}
