"use client";

import Image from "next/image";
import { ArrowRight, Check, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { dispatchHomePopup } from "./HomeLeadPopup";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Brand mesh backdrop — purple bloom top-left, teal bloom right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(74,46,143,0.16),transparent_65%)] blur-2xl" />
        <div className="absolute top-10 -right-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(0,179,169,0.14),transparent_65%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[color:var(--ivory-deep)]" />
        {/* Fine grid lines for an editorial feel */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(52,28,109,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(52,28,109,0.04)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="container-x grid items-center gap-10 py-12 sm:py-16 lg:min-h-[520px] lg:grid-cols-2 lg:gap-14 lg:py-16">
        <div className="relative z-10 max-w-2xl">
          {/* Teal pill badge */}
          <p className="rise rise-1 mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(0,179,169,0.35)] bg-[rgba(0,179,169,0.08)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[color:var(--gold-deep)] sm:text-xs">
            <span className="accent-dot accent-dot-sm" aria-hidden />
            Admissions 2026 · Free Guidance
          </p>

          <h1 className="rise rise-2 max-w-[760px] text-[clamp(2.5rem,5.4vw,4.3rem)] font-extrabold leading-[1.03] tracking-[-0.045em] text-[color:var(--forest-deep)]">
            Find the right college.{" "}
            <span className="grad-text">Build the future</span> you want.
          </h1>
          <p className="rise rise-3 mt-5 max-w-xl text-base leading-relaxed text-[color:var(--ink-soft)] sm:text-lg">
            Unbiased guidance for courses, colleges, and admissions — from
            counsellors who put your goals first.
          </p>

          <div className="rise rise-4 mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={dispatchHomePopup}
              className="btn-primary inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-semibold"
            >
              Get Free Counselling <ArrowRight size={19} aria-hidden />
            </button>
            <a
              href="#partners"
              className="btn-secondary inline-flex min-h-14 items-center justify-center rounded-full px-8 py-3.5 text-base font-semibold"
            >
              Explore Universities
            </a>
          </div>

          <ul className="rise rise-5 mt-9 flex flex-wrap gap-3 text-sm font-semibold text-[color:var(--ink)]">
            {[
              { icon: Users, label: "Personalized Guidance" },
              { icon: MessageCircle, label: "Expert Counsellors" },
              { icon: ShieldCheck, label: "Student-First Approach" },
            ].map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--rule-soft)] bg-white/80 px-4 py-2 shadow-[var(--shadow-subtle)] backdrop-blur"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[rgba(0,179,169,0.14)] text-[color:var(--gold-deep)]">
                  <Icon size={15} strokeWidth={2.2} aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[700px] lg:max-w-none">
          {/* Layered frame — purple depth + teal halo */}
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-[rgba(52,28,109,0.16)] via-transparent to-[rgba(0,179,169,0.18)] blur-2xl" aria-hidden />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/80 bg-[color:var(--ivory-deep)] shadow-[0_28px_70px_-30px_rgba(36,18,82,0.45)] ring-4 ring-white">
            <Image
              src="/hero-admission-guidance.png"
              alt="A student discussing university options with an admissions counsellor"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(36,18,82,0.28)] via-transparent to-transparent" />
          </div>

          {/* Floating stat chip */}
          <div className="absolute -bottom-5 left-4 hidden items-center gap-3 rounded-2xl border border-[color:var(--rule-soft)] bg-white/95 px-4 py-3 shadow-[var(--shadow-float)] backdrop-blur sm:flex lg:-left-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--grad-brand)] text-white">
              <Check size={22} strokeWidth={2.6} aria-hidden />
            </span>
            <div>
              <p className="text-sm font-extrabold leading-tight text-[color:var(--forest-deep)]">
                12,000+ students
              </p>
              <p className="text-xs font-medium text-[color:var(--muted)]">
                guided to the right campus
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
