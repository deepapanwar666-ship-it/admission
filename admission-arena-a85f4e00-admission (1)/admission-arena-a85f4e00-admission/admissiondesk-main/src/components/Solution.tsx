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
    <section id="how-we-help" className="bg-[color:var(--parchment)]">
      <div className="container-x py-14 sm:py-16 lg:py-20">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="eyebrow justify-center">How we help</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[color:var(--forest-deep)] sm:text-4xl lg:text-[2.6rem]">
            From clarity to confidence —{" "}
            <span className="font-italic-serif text-[color:var(--gold-deep)]">
              every step.
            </span>
          </h2>
          <p className="mt-3 text-base text-[color:var(--ink-soft)] sm:text-lg">
            Three simple steps between you and the right campus.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="group relative flex h-full items-start gap-4 overflow-hidden rounded-[20px] border border-[color:var(--rule-soft)] bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(0,179,169,0.4)] hover:shadow-[var(--shadow-float)] sm:gap-5 sm:p-7"
            >
              {/* Step index ribbon */}
              <span className="absolute right-4 top-3 font-display text-5xl font-extrabold leading-none text-[color:var(--ivory-deep)] transition-colors group-hover:text-[rgba(0,179,169,0.14)]">
                {`0${i + 1}`}
              </span>
              <span className="relative inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[image:var(--grad-brand)] text-white shadow-[0_10px_24px_-12px_rgba(52,28,109,0.6)] sm:h-[72px] sm:w-[72px]">
                <Icon size={29} strokeWidth={1.8} aria-hidden />
              </span>
              <div className="relative pt-1">
                <h3 className="text-lg font-bold leading-snug text-[color:var(--forest-deep)] sm:text-xl">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--ink-soft)] sm:text-base">
                  {desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={dispatchHomePopup}
            className="btn-primary rounded-full px-8 py-3.5 text-base"
          >
            Talk to an expert
          </button>
        </div>
      </div>
    </section>
  );
}
