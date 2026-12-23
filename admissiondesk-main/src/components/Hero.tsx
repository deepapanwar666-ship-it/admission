"use client";

import Image from "next/image";
import { ArrowRight, GraduationCap, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { dispatchHomePopup } from "./HomeLeadPopup";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-9 py-10 sm:py-14 lg:min-h-[430px] lg:grid-cols-2 lg:gap-12 lg:py-12">
        <div className="relative z-10 max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-blue-600 sm:text-sm">
            Your goals. A brighter tomorrow.
          </p>
          <h1 className="max-w-[760px] text-[clamp(2.45rem,5.3vw,4.15rem)] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#102b57]">
            Find the right college. Build the future you want.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Unbiased guidance for courses, colleges, and admissions.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={dispatchHomePopup}
              className="btn-primary inline-flex min-h-14 items-center justify-center gap-2 rounded-lg bg-blue-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Get Free Counselling <ArrowRight size={19} aria-hidden />
            </button>
            <a
              href="#partners"
              className="btn-secondary inline-flex min-h-14 items-center justify-center rounded-lg border border-blue-500 bg-white px-7 py-3.5 text-base font-semibold text-blue-600 transition hover:bg-blue-50"
            >
              Explore Universities
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#18345f]">
            <li className="inline-flex items-center gap-2"><Users size={21} className="text-blue-600" aria-hidden /> Personalized Guidance</li>
            <li className="inline-flex items-center gap-2"><MessageCircle size={21} className="text-blue-600" aria-hidden /> Expert Counsellors</li>
            <li className="inline-flex items-center gap-2"><ShieldCheck size={21} className="text-blue-600" aria-hidden /> Student-First Approach</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[700px] lg:max-w-none">
          <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-blue-100/80 blur-2xl" aria-hidden />
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-blue-50 shadow-[0_22px_60px_-28px_rgba(16,43,87,0.38)] ring-1 ring-blue-100">
            <Image
              src="/hero-admission-guidance.png"
              alt="A student discussing university options with an admissions counsellor"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
