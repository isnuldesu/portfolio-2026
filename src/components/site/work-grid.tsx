"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

import { ProjectVisual } from "@/components/site/project-visual";
import { t, type L, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type WorkGroup = "product" | "brand" | "type";

export type WorkItem = {
  slug: string;
  title: string;
  cover: string;
  screen?: string;
  role: string;
  year: string;
  discipline: string;
  teaser: string;
  group: WorkGroup;
};

const filters: { key: "all" | WorkGroup; label: L }[] = [
  { key: "all", label: { id: "Semua", en: "All" } },
  { key: "product", label: { id: "Produk", en: "Product" } },
  { key: "brand", label: { id: "Brand", en: "Brand" } },
  { key: "type", label: { id: "Font", en: "Type" } },
];

/**
 * The work index as a Whop-style discover page: a row of filter pills over a
 * grid of hairline cards, each with its preview inset at the top, a title, a
 * two-line teaser and a quiet meta row. Frosted UI's card, not a stage.
 */
export function WorkGrid({
  items,
  locale,
  eyebrow,
  view,
}: {
  items: WorkItem[];
  locale: Locale;
  eyebrow: string;
  view: string;
}) {
  const [active, setActive] = useState<"all" | WorkGroup>("all");
  const shown = active === "all" ? items : items.filter((item) => item.group === active);
  const count = (key: "all" | WorkGroup) =>
    key === "all" ? items.length : items.filter((item) => item.group === key).length;

  return (
    <section aria-label={eyebrow} className="mx-auto w-full max-w-[90rem] px-5 pb-16 sm:px-8 md:pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="label-text text-muted-foreground">
          {eyebrow} <span aria-hidden="true">/</span> {String(shown.length).padStart(2, "0")}
        </p>
        <div role="tablist" aria-label={eyebrow} className="flex flex-wrap gap-1.5">
          {filters.map((filter) => {
            const on = filter.key === active;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(filter.key)}
                className={cn(
                  "press inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  on
                    ? "bg-primary text-primary-foreground"
                    : "glass text-foreground/70 hover:text-foreground",
                )}
              >
                {t(filter.label, locale)}
                <span className={cn("tabular-nums text-xs", on ? "opacity-60" : "text-muted-foreground")}>
                  {count(filter.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((item, index) => (
          <li key={item.slug}>
            <Link
              href={`/${locale}/work/${item.slug}`}
              className="glass group flex h-full flex-col gap-4 rounded-2xl p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              <div className="overflow-hidden rounded-xl">
                <ProjectVisual
                  cover={item.cover}
                  screen={item.screen}
                  sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 92vw"
                  priority={index < 3}
                  className="aspect-[16/10] rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col px-2.5 pb-2.5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
                  <ArrowUpRight
                    aria-label={view}
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                  />
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{item.teaser}</p>
                <div className="mt-auto flex flex-col items-start gap-2 pt-4">
                  <span className="inline-flex h-6 items-center rounded-full bg-[var(--glass-edge)] px-2.5 text-xs font-medium">
                    {item.discipline}
                  </span>
                  <span className="label-text text-muted-foreground">
                    {item.year} · {item.role}
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
