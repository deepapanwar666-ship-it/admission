import { GraduationCap, Trophy, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  { icon: GraduationCap, value: "12,000+", label: "Students Guided" },
  { icon: Trophy, value: "5+ Years", label: "Experience" },
  { icon: ShieldCheck, value: "No Hidden Charges", label: "Transparent & Honest Guidance" },
];

export function TrustBar() {
  return (
    <section aria-label="AdmissionDesk trust information" className="border-y border-blue-100 bg-[#eaf4ff]">
      <div className="container-x py-6 sm:py-7">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center justify-center gap-4 sm:border-r sm:border-blue-200 last:border-r-0">
              <Icon size={34} strokeWidth={1.8} className="shrink-0 text-blue-600" aria-hidden />
              <div>
                <p className="font-display text-lg font-extrabold leading-tight text-[#102b57] sm:text-xl">{value}</p>
                <p className="mt-1 text-sm text-slate-600">{label}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
