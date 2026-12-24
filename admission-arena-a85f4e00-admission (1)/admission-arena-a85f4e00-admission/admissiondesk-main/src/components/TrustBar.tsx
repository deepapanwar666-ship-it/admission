import { GraduationCap, Trophy, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  { icon: GraduationCap, value: "12,000+", label: "Students Guided" },
  { icon: Trophy, value: "5+ Years", label: "Experience" },
  { icon: ShieldCheck, value: "No Hidden Charges", label: "Transparent & Honest Guidance" },
];

export function TrustBar() {
  return (
    <section
      aria-label="AdmissionDesk trust information"
      className="border-y border-[color:var(--rule-soft)] bg-[color:var(--ivory-deep)]"
    >
      <div className="container-x py-6 sm:py-7">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, value, label }) => (
            <li
              key={label}
              className="flex items-center justify-center gap-4 sm:border-r sm:border-[color:var(--rule)] last:border-r-0"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[rgba(0,179,169,0.12)] text-[color:var(--gold-deep)] ring-1 ring-[rgba(0,179,169,0.25)]">
                <Icon size={24} strokeWidth={1.9} aria-hidden />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold leading-tight text-[color:var(--forest)] sm:text-xl">
                  {value}
                </p>
                <p className="mt-1 text-sm text-[color:var(--ink-soft)]">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
