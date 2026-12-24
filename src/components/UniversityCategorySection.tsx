"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { UniversityCategory } from "@/lib/constants";
import { dispatchHomePopup } from "./HomeLeadPopup";

type UniversityCategorySectionProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  universities: UniversityCategory[];
  initialVisible?: number;
};

export function UniversityCategorySection({
  title,
  eyebrow = "Universities we counsel for",
  description,
  universities,
  initialVisible = 4,
}: UniversityCategorySectionProps) {
  const [showAll, setShowAll] = useState(false);

  const visibleUniversities = showAll
    ? universities
    : universities.slice(0, initialVisible);

  return (
    <section className="section">
      <div className="container-x py-12 md:py-20">

        {/* Header */}
        <header className="max-w-3xl mb-8 md:mb-12">
          <p className="eyebrow">{eyebrow}</p>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl mt-4 leading-[1.04] text-[color:var(--forest-deep)]">
            {title}
          </h2>

          {description && (
            <p className="mt-4 text-base md:text-lg leading-relaxed text-[color:var(--ink-soft)]">
              {description}
            </p>
          )}
        </header>

        {/* Universities */}
        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {visibleUniversities.map((university) => (
            <button
              key={university.slug}
              type="button"
              onClick={dispatchHomePopup}
              className="flex flex-col rounded-2xl border transition-all text-left w-full border-[color:var(--rule-soft)] bg-[color:var(--cream)] hover:border-[color:var(--forest)]/30 hover:bg-[color:var(--ivory)] hover:shadow-md cursor-pointer overflow-hidden"
            >
              {/* Image / Initial */}
              {university.image ? (
                <div className="relative h-32 w-full">
                  <Image
                    src={university.image}
                    alt={`${university.name} campus`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                  <span className="absolute bottom-3 left-3 inline-flex w-10 h-10 items-center justify-center rounded-full font-display text-xs font-semibold bg-black/40 backdrop-blur-sm border border-white/20 text-white">
                    {university.shortName}
                  </span>
                </div>
              ) : (
                <div className="px-5 pt-5">
                  <span className="inline-flex w-11 h-11 items-center justify-center rounded-full font-display text-xs font-semibold bg-[color:var(--forest)]/10 text-[color:var(--forest-deep)]">
                    {university.shortName}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="flex flex-col gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-base font-semibold text-[color:var(--ink)] leading-snug">
                    {university.name}
                  </p>

                  <p className="mt-1 text-xs text-[color:var(--muted)]">
                    {university.city}
                  </p>

                  <p className="mt-3 text-sm text-[color:var(--ink-soft)] leading-relaxed">
                    {university.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[color:var(--rule-soft)]">

                  <div>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--muted)]">
                      Fees
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--forest-deep)]">
                      {university.feesRange}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--muted)]">
                      Avg Package
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--forest-deep)]">
                      {university.averagePackage}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--muted)]">
                      Placement
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--forest-deep)]">
                      {university.placement}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--muted)]">
                      NAAC
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[color:var(--forest-deep)]">
                      {university.naac}
                    </p>
                  </div>

                </div>

                {/* CTA */}
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--forest-deep)]">
                  Ask a counsellor
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* View All */}
        {universities.length > initialVisible && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-expanded={showAll}
              className="btn-secondary text-sm md:text-base py-3 md:py-3.5 px-6 md:px-8"
            >
              {showAll
                ? `Show Fewer ${title.replace("Top ", "")}`
                : `View All ${title.replace("Top ", "")}`}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
