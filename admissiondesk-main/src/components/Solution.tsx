"use client";

import { Target, FileSearch, UsersRound } from "lucide-react";
import { dispatchHomePopup } from "./HomeLeadPopup";

const STEPS = [
  {
    icon: Target,
    title: "Understand your goals",
    desc: "We take time to know your interests, strengths, and career aspirations.",
  },
  {
    icon: FileSearch,
    title: "Compare colleges",
    desc: "Get unbiased insights on courses, colleges, eligibility, and more.",
  },
  {
    icon: UsersRound,
    title: "Get admission support",
    desc: "From applications to documentation, we guide you through each step.",
  },
];

export function Solution() {
  return (
    <section id="how-we-help" className="bg-[#f2f8ff]">
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#102b57] sm:text-4xl lg:text-[2.6rem]">
            How we help
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            From clarity to confidence — we’re with you at every step.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="flex h-full items-start gap-4 rounded-2xl border border-blue-50 bg-white p-5 shadow-[0_8px_30px_-22px_rgba(16,43,87,0.35)] sm:gap-5 sm:p-6">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#eaf4ff] text-blue-600 sm:h-[72px] sm:w-[72px]">
                <Icon size={29} strokeWidth={1.8} aria-hidden />
              </span>
              <div className="pt-1">
                <h3 className="text-lg font-bold leading-snug text-[#102b57] sm:text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button type="button" onClick={dispatchHomePopup} className="btn-primary rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
            Talk to an expert
          </button>
        </div>
      </div>
    </section>
  );
}
