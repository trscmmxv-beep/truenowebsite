import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Headline } from "./RichText";
import { PageTitle } from "./PageTitle";
import type { Crumb } from "../lib/schema";

/** Dark first band of the second-level pages: path, title, one paragraph, buttons. */
export function IntroBand({
  crumbs,
  label,
  headline,
  intro,
  children,
}: {
  crumbs: Crumb[];
  label: string;
  headline: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-carbon px-6 pt-8 pb-12 text-white md:pt-12 md:pb-16">
      <div className="mx-auto max-w-[1200px]">
        <Breadcrumbs crumbs={crumbs} className="mb-8 md:mb-12" />
        <PageTitle label={label}>
          <Headline text={headline} />
        </PageTitle>
        <p className="mt-6 max-w-2xl text-body text-white/80">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
