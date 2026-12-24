import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import "./upes.css";
import { Header } from "@/components/Header";
import { Suspense } from "react";
import { ThemedLeadForm } from "@/components/college/ThemedLeadForm";
import { HomeLeadPopup } from "@/components/HomeLeadPopup";
import { SITE, PAGE_CONTACTS } from "@/lib/site";


export const metadata: Metadata = {
  title: "UPES Dehradun Admissions 2027 | Courses, Fees & Placements",
  description:
    "Explore UPES Dehradun courses, fees, scholarships, entrance exams, admission process and placements. Get free admission counselling from Admission Desk.",
  alternates: {
    canonical: "/upes",
  },
};

/* NIRF rankings as published by the university */
const RANKS = [
  { val: "#18", label: "NIRF Law (All India)" },
  { val: "#36", label: "NIRF Management" },
  { val: "#43", label: "NIRF Engineering" },
  { val: "#45", label: "NIRF University Category" },
  { val: "#45", label: "NIRF Research Category" },
  { val: "Band 11–50", label: "NIRF Innovation Category", small: true },
];

/* Programme comparison table — course, specialisations, fees, eligibility, session */
const PROGRAM_ROWS: Array<[string, string, string, string, string]> = [
  [
    "B.Tech CSE",
    "AI & ML, Cloud Computing, Cyber Security, Full Stack",
    "₹16.5 – 20.2 Lakhs",
    "10+2 with 50% + UPESEAT / JEE",
    "Application Open 2027",
  ],
  [
    "B.Sc & BCA",
    "Data Science, Gaming & Graphics, IT Infrastructure",
    "₹3.8 – 4.5 Lakhs",
    "10+2 with 50% marks",
    "Application Open 2027",
  ],
  [
    "M.Tech & MCA",
    "Advanced Computing & Software Engineering",
    "₹4.2 – 5.5 Lakhs",
    "BE / B.Tech / Graduation with 60%",
    "Batch June 2027",
  ],
  [
    "MBA",
    "Logistics, Supply Chain, Analytics, International Business",
    "Contact Us",
    "Graduation with 50% + CAT / MAT / CMAT / UPESMET",
    "Admissions Open",
  ],
  [
    "BBA & B.Com",
    "Digital Marketing, Financial Analysis, ACCA / CMA",
    "Contact Us",
    "10+2 with 50% (any stream)",
    "Admissions Open",
  ],
  [
    "Integrated",
    "5-Year Integrated BBA+MBA / B.Com+MBA programmes",
    "Contact Us",
    "10+2 with 50%",
    "Admissions Open",
  ],
  [
    "Integrated Law",
    "BA LLB (Hons.), BBA LLB (Hons.) — 5 Years",
    "Contact Us",
    "10+2 with 50% + CLAT / LSAT / ULSAT",
    "Admissions Open",
  ],
  [
    "LLB & LLM",
    "Post-graduate & advanced legal specialisations",
    "Contact Us",
    "Graduation with 50% + CLAT PG",
    "Admissions Open",
  ],
  [
    "B.Des",
    "User Experience, Product, Interaction, Graphic Design",
    "Contact Us",
    "10+2 + Portfolio · UCEED / UPESDAT",
    "Admissions Open",
  ],
  [
    "M.Des",
    "Master of Design specialisations",
    "Contact Us",
    "Graduation + Portfolio · UCEED / UPESDAT",
    "Admissions Open",
  ],
  [
    "B.Tech Core",
    "Aerospace, Mechanical, Civil, Chemical, Petroleum",
    "Contact Us",
    "10+2 with PCM (50%) + JEE / UPESEAT",
    "Admissions Open",
  ],
  [
    "M.Tech & M.Sc",
    "Advanced Energy, Sustainability & Technology",
    "Contact Us",
    "BE / B.Tech with 60%",
    "Admissions Open",
  ],
  [
    "UG Programmes",
    "BA & B.Sc (Hons.) in Economics, Psychology, Media",
    "Contact Us",
    "10+2 with 50% · CUET / Merit",
    "Admissions Open",
  ],
  [
    "PG Programmes",
    "MA in Arts & Social Science specialisations",
    "Contact Us",
    "Graduation with 50% · Merit",
    "Admissions Open",
  ],
  [
    "Pharmacy",
    "B.Pharm — Foundation in Pharmaceutical Sciences",
    "Contact Us",
    "10+2 with PCB (50%) + GPAT / Merit",
    "Admissions Open",
  ],
  [
    "B.Sc & B.Tech",
    "Biotech, Food Tech, Biomedical & Life Sciences",
    "Contact Us",
    "10+2 with PCB / PCM (50%)",
    "Admissions Open",
  ],
  [
    "M.Sc Programmes",
    "Advancements in Healthcare & Biology",
    "Contact Us",
    "B.Sc with 50% · Merit",
    "Admissions Open",
  ],
];

/* Course-wise eligibility & fee cards */
const COURSE_CARDS = [
  {
    title: "B.Tech Computer Science (CSE)",
    desc: "Specialised CSE tracks in Cloud Computing, AI & Machine Learning, Cyber Security and Big Data at the School of Computer Science.",
    eligibility: "10+2 with Physics, Chemistry & Maths (min 50–60%). JEE Main / UPESEAT preferred.",
    duration: "4 Years",
    fee: "₹12.5 – 18.2 Lakhs (total)",
  },
  {
    title: "B.Tech Engineering",
    desc: "Core engineering fields including Aerospace, Automotive, Chemical, Mechanical and Petroleum Engineering.",
    eligibility: "10+2 with PCM (min 50%). Board merit / JEE Main selection.",
    duration: "4 Years",
    fee: "₹9.8 – 14.5 Lakhs (total)",
  },
  {
    title: "MBA Programmes",
    desc: "Specialised MBAs in Oil & Gas, Power Management, Logistics & Supply Chain, Aviation Management and Business Analytics.",
    eligibility: "Graduation with minimum 50%. CAT / MAT / CMAT or UPESMET scores.",
    duration: "2 Years",
    fee: "₹8.50 – 12.40 Lakhs (total)",
  },
  {
    title: "BBA & B.Com (Hons)",
    desc: "Designed for business careers with a focus on entrepreneurship, marketing, finance and foreign trade.",
    eligibility: "10+2 in any stream (min 50%). Merit-based selection.",
    duration: "3 Years",
    fee: "₹6.20 – 8.80 Lakhs (total)",
  },
  {
    title: "BCA Computing Programmes",
    desc: "Offered in association with Oracle across AI & ML, Data Science, Cyber Security and Cloud DevOps.",
    eligibility: "10+2 ≥ 50% with Maths / CS / IT / IP.",
    duration: "3 Years (3+1 Hons.)",
    fee: "₹6.28 Lakhs (total)",
  },
  {
    title: "B.Des & M.Des Design",
    desc: "Specialisations in Product Design, Transportation Design, Graphic Design and Interaction Design at the School of Design.",
    eligibility: "10+2 with portfolio review. UCEED or UPESDAT preferred.",
    duration: "4 Years (B.Des) / 2 Years (M.Des)",
    fee: "₹9.50 – 14.20 Lakhs (total)",
  },
  {
    title: "School of Law (BA LLB / BBA LLB)",
    desc: "BCI approved, with focus on Corporate Law, Intellectual Property, Energy Law and Cyber Law plus court internship training.",
    eligibility: "10+2 with minimum 50%. CLAT / LSAT or ULSAT preferred.",
    duration: "5 Years",
    fee: "₹8.80 – 11.50 Lakhs (total)",
  },
];

const SCHOLARSHIPS = [
  {
    title: "Academic & Exam Merit",
    badge: "10% – 100%",
    note: "Tuition scholarships from 10% up to 30% based on Class 12 aggregate. Up to 100% tuition waiver for ≥ 95.01 percentile in JEE Main or CUET.",
  },
  {
    title: "Girl Student Merit Support",
    badge: "Up to 30%",
    note: "Special consideration across all score bands — 10% to 30% tuition fee scholarship starting from 60% aggregate in Class 12.",
  },
  {
    title: "Uttarakhand Domicile Quota",
    badge: "25% per Semester",
    note: "25% seat reservation plus a continuous 25% tuition fee concession per semester for permanent residents with a valid domicile certificate.",
  },
  {
    title: "Merit Renewal (2nd Year Onwards)",
    badge: "Up to 20%",
    note: "Top 10% students in each programme receive a 10–20% tuition waiver, subject to maintaining 8.5+ CGPA and 75% attendance.",
  },
];

const BRANDS = [
  "Amazon",
  "Microsoft",
  "Accenture",
  "Infosys",
  "IBM",
  "Adobe",
  "Wipro",
  "TCS",
];

const FAQS: Array<[string, string]> = [
  [
    "Is UPES Dehradun admission open for 2027–28?",
    "Yes — admission enquiries for the 2027–28 session at UPES Dehradun are open. Register your interest on this page and a senior counsellor from Admission Desk will contact you with course options, eligibility, fees and application steps. Applying early is recommended, as seats in popular branches like B.Tech CSE and MBA fill quickly.",
  ],
  [
    "Is AdmissionDesk the official website of UPES?",
    "No. AdmissionDesk is an authorised admission partner and independent consultancy. This is not the official website of UPES or any listed university. We provide free counselling and application assistance; final admission is subject to the university's official eligibility criteria, merit list, documentation and seat availability.",
  ],
  [
    "How can I apply for admission to UPES?",
    "Choose your programme on this page, check the eligibility criteria, then submit the enquiry form above. A counsellor will walk you through the application process, documents and entrance test options for your programme.",
  ],
  [
    "What are the eligibility criteria for UPES programmes?",
    "Eligibility varies by programme. Most UG programmes need 10+2 with 50% marks; B.Tech needs PCM with JEE Main / UPESEAT; MBA needs graduation with 50% plus CAT / MAT / CMAT / UPESMET; Law needs 10+2 with 50% plus CLAT / LSAT / ULSAT. Check the course table above for programme-wise criteria.",
  ],
  [
    "Does UPES accept JEE Main and CUET scores?",
    "Yes. JEE Main scores are accepted for B.Tech admissions and unlock premium merit-based scholarships. CUET (UG) is accepted for undergraduate admissions across BBA, BCA, B.Com and B.Sc streams. UPES also conducts its own entrance tests — UPESEAT, UPESMET and ULSAT.",
  ],
  [
    "What is the fee for B.Tech CSE at UPES Dehradun?",
    "The total tuition fee for B.Tech CSE typically ranges between ₹12.5 Lakhs and ₹18.2 Lakhs for the complete course duration, depending on the specialisation and eligible merit scholarships. Speak with a counsellor for the exact current fee structure.",
  ],
  [
    "Does UPES offer scholarships?",
    "Yes. Scholarship opportunities include academic merit (10–30%, up to 100% for top JEE Main / CUET percentiles), girl student support, an Uttarakhand domicile quota of 25% per semester, and merit renewals of up to 20% in later years subject to CGPA and attendance criteria.",
  ],
  [
    "What is the placement record at UPES?",
    "As published by the university, the highest package recorded is ₹1.3 Cr, with the top 10% of students averaging ₹17.4 LPA. Graduates have been recruited by global brands including Amazon, Microsoft, Accenture, Infosys and IBM. Outcomes vary by programme and individual candidate.",
  ],
  [
    "What is the fee structure at UPES?",
    "Fees vary according to the programme, course structure and admission cycle. The table above shows indicative total fees for major programmes. For exact programme-wise fee details, connect with an admission counsellor for the latest information.",
  ],
  [
    "How can I get UPES admission counselling?",
    "Submit your details through the enquiry form on this page. An Admission Desk counsellor can then guide you regarding programmes, eligibility, the admission process, fees and available scholarship opportunities — at zero cost.",
  ],
  [
    "Can I get help choosing the right UPES programme?",
    "Yes. Admission counselling helps students understand different programme options and choose a course based on academic background, interests and career goals.",
  ],
];

export default function UpesPage() {
  return (
    <>
      <Header whatsapp={PAGE_CONTACTS.upes.whatsapp} />
      <main className="upes-root">
        {/* ================= HERO + TRUST NOTICE + ENQUIRE FORM ================= */}
        <section className="upes-hero">
          <div className="upes-container">
            <div className="upes-breadcrumb">
              Admission Desk / Universities / UPES Dehradun
            </div>

            <div className="upes-hero-inner">
              {/* LEFT — headline, trust notice, CTAs */}
              <div className="upes-hero-content">
                <span className="upes-hero-eyebrow">
                  <span className="upes-badge-dot" aria-hidden /> Admissions Open
                  2027–28
                </span>

                <h1 className="upes-hero-title">
                  India&apos;s AI-First{" "}
                  <span className="upes-hero-accent">University</span>
                </h1>

                <p className="upes-hero-sub">
                  Study at UPES Dehradun — 100+ AI-integrated programmes with
                  dedicated mentoring and career support. QS #1 in Academic
                  Reputation · NIRF #45 in India · ₹1.3 Cr highest package.
                </p>

                {/* FCP disclaimer — trust & partnership notice */}
                <div className="upes-notice" role="note" aria-label="Disclaimer">
                  <span className="upes-notice-icon" aria-hidden>
                    i
                  </span>
                  <p>
                    <strong>Trust &amp; Partnership Notice:</strong>{" "}
                    AdmissionDesk is an authorised admission partner &amp;
                    independent consultancy. This is not the official website of
                    UPES. Final admission is subject to official UPES eligibility criteria, merit list,
                    documentation and seat availability.
                  </p>
                </div>

                <p className="upes-hero-label">Admission Counselling Partner</p>

                <div className="upes-hero-cta flex flex-wrap gap-3">
                  <a href="#programmes" className="upes-btn-primary">
                    Explore Programmes
                  </a>
                  <a href="#enquire" className="upes-btn-ghost">
                    Enquire Now
                  </a>
                </div>
              </div>

              {/* RIGHT — inline enquiry form (anchor targets #enquire / #apply) */}
              <div>
                <span id="apply" aria-hidden />
                <div className="upes-hero-form-card" id="enquire">
                  <span className="upes-eyebrow-light">Enquire Now</span>
                  <h2 className="upes-form-title" style={{ marginTop: "0.5rem" }}>
                    Talk to an Education Counsellor
                  </h2>
                  <p className="upes-form-kicker">
                    Our advisor will call you shortly — programme, eligibility,
                    fees and scholarships, explained on one call.
                  </p>
                  <p className="upes-form-required">
                    Fields marked * are required. Your details are 100%
                    confidential.
                  </p>

                  <div style={{ marginTop: "1.3rem" }}>
                    <Suspense fallback={null}>
                      <ThemedLeadForm
                        university="UPES"
                        buttonLabel="Submit Now"
                        successText="Thank you! Our admissions counsellor for UPES Dehradun will contact you within 24 hours."
                        classes={{
                          form: "space-y-4",
                          field: "block",
                          label: "field-label",
                          select: "field-select",
                          button:
                            "upes-btn-primary w-full py-3.5 text-base border-0 cursor-pointer",
                          consent: "flex gap-3 items-start text-sm",
                          error: "field-error",
                          success: "p-5 rounded-lg",
                          successTitle: "font-semibold text-lg",
                        }}
                      />
                    </Suspense>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= NIRF RANKINGS STRIP ================= */}
        <section
          className="upes-section upes-section-gray"
          style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem" }}
          aria-label="NIRF rankings"
        >
          <div className="upes-container">
            <div style={{ textAlign: "center", marginBottom: "1.8rem" }}>
              <span className="upes-eyebrow-light">
                Rankings &amp; Recognition
              </span>
              <p
                className="upes-body"
                style={{ marginTop: "0.5rem", fontSize: "0.95rem" }}
              >
                NIRF Rankings — Government of India
              </p>
            </div>

            <div className="upes-ranks">
              {RANKS.map((r) => (
                <div key={r.label} className="upes-rank">
                  <div
                    className={`upes-rank-val${r.small ? " upes-rank-val--sm" : ""}`}
                  >
                    {r.val}
                  </div>
                  <div className="upes-rank-label">{r.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= THE UPES EDGE ================= */}
        <section id="edge" className="upes-section upes-section-white">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <span className="upes-eyebrow-light">Why UPES</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                The UPES Edge
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                Experience immersive learning at India&apos;s AI-First University
                in the Himalayan foothills of Dehradun — cutting-edge
                technology, flexible interdisciplinary pathways and a
                career-first approach.
              </p>
            </div>

            <div className="upes-edge-grid">
              <div className="upes-edge-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/colleges/upes/campus.jpg"
                  alt="UPES Dehradun foothills campus"
                />
                <div className="upes-edge-cap">Foothills Campus · Dehradun</div>
              </div>
              <div className="upes-edge-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/colleges/upes/lab.jpg"
                  alt="Classroom and labs at UPES"
                />
                <div className="upes-edge-cap">Classrooms in the Hills</div>
              </div>
              <div className="upes-edge-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/colleges/upes/code.jpg"
                  alt="AI-integrated learning at UPES"
                />
                <div className="upes-edge-cap">AI-Integrated Labs</div>
              </div>
            </div>

            <div className="upes-edge-stats">
              <div className="upes-edge-stat">
                <b>240+</b>
                <span>Start-ups incubated at the Runway Incubator</span>
              </div>
              <div className="upes-edge-stat">
                <b>70+</b>
                <span>Global alliances across 30+ countries</span>
              </div>
              <div className="upes-edge-stat">
                <b>School for Life</b>
                <span>Holistic development framework for every student</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROGRAMME COMPARISON TABLE ================= */}
        <section id="programmes" className="upes-section upes-section-gray">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 2.5rem" }}>
              <span className="upes-eyebrow-light">Specialisations</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                100+ AI-Integrated Programmes
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                Compare courses, indicative fees and eligibility across UPES
                schools — engineering, business, law, design, health sciences
                and more.
              </p>
            </div>

            <div className="upes-table-wrap">
              <table className="upes-fee-table upes-prog-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Total Fees</th>
                    <th>Eligibility</th>
                    <th>Application Date</th>
                    <th style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PROGRAM_ROWS.map(([name, sub, fees, elig, session]) => (
                    <tr key={name}>
                      <td>
                        <span className="upes-course-name">{name}</span>
                        <span className="upes-course-sub">{sub}</span>
                      </td>
                      <td>{fees}</td>
                      <td>{elig}</td>
                      <td>{session}</td>
                      <td>
                        <a href="#enquire" className="upes-table-btn">
                          Enquire Now
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="upes-fee-foot" style={{ marginTop: "1.1rem" }}>
              Fees are indicative total programme fees and may vary by
              specialisation and applicable scholarship. Confirm current fees
              with a counsellor before applying.
            </p>
          </div>
        </section>

        {/* ================= COURSE-WISE ELIGIBILITY & FEES ================= */}
        <section className="upes-section upes-section-white">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <span className="upes-eyebrow-light">Admission Requirements</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                Detailed Course-wise Eligibility &amp; Fee Details
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                Review the academic criteria, specialisations and career
                pathways for the major programmes offered at UPES Dehradun.
              </p>
            </div>

            <div className="upes-course-grid">
              {COURSE_CARDS.map((c) => (
                <article key={c.title} className="upes-course-card">
                  <h3 className="upes-course-title">{c.title}</h3>
                  <p className="upes-course-desc">{c.desc}</p>
                  <div className="upes-meta">
                    <div className="upes-meta-row">
                      <b>Eligibility</b>
                      <span>{c.eligibility}</span>
                    </div>
                    <div className="upes-meta-row">
                      <b>Duration</b>
                      <span>{c.duration}</span>
                    </div>
                    <div className="upes-meta-row">
                      <b>Fees</b>
                      <span>{c.fee}</span>
                    </div>
                  </div>
                  <a href="#enquire" className="upes-course-link">
                    Enquire about {c.title.split(" ")[0]} →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ACCEPTED ENTRANCE EXAMS ================= */}
        <section className="upes-section upes-section-gray">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <span className="upes-eyebrow-light">Admission Criteria</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                Accepted Entrance Exams &amp; Criteria
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                UPES Dehradun uses national-level exam scores and academic merit
                to evaluate candidates fairly.
              </p>
            </div>

            <div className="upes-exam-grid">
              <div className="upes-exam-card">
                <span className="upes-exam-tag">National Level</span>
                <h3 className="upes-exam-title">JEE Main</h3>
                <p className="upes-exam-text">
                  Accepted for B.Tech admissions. A strong percentile also
                  unlocks premium merit-based scholarships at UPES.
                </p>
              </div>

              <div className="upes-exam-card">
                <span className="upes-exam-tag">National Level</span>
                <h3 className="upes-exam-title">CUET (UG)</h3>
                <p className="upes-exam-text">
                  Accepted for undergraduate admissions across BBA, BCA, B.Com
                  and B.Sc streams alongside board-merit criteria.
                </p>
              </div>

              <div className="upes-exam-card">
                <span className="upes-exam-tag">National Level</span>
                <h3 className="upes-exam-title">CAT / MAT / CMAT</h3>
                <p className="upes-exam-text">
                  Accepted for MBA admissions, followed by interview rounds for
                  shortlisted candidates.
                </p>
              </div>

              <div className="upes-exam-card upes-exam-wide">
                <span className="upes-exam-tag upes-exam-tag--alt">
                  Institutional Tests
                </span>
                <h3 className="upes-exam-title">
                  UPESEAT / UPESMET / ULSAT 2027
                </h3>
                <p className="upes-exam-text">
                  UPES conducts its own online entrance tests for technical,
                  management and law courses — and performance in these tests
                  drives scholarship tiers.
                </p>
                <ul className="upes-exam-list">
                  <li>
                    <b>Mode</b>
                    Online proctored / computer-based test
                  </li>
                  <li>
                    <b>Pattern</b>
                    Objective-type MCQs
                  </li>
                  <li>
                    <b>Scholarship Link</b>
                    Test performance decides your scholarship slab
                  </li>
                </ul>
                <a href="#enquire" className="upes-exam-cta">
                  Enquire about test registration →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SCHOLARSHIPS ================= */}
        <section className="upes-section upes-section-white">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <span className="upes-eyebrow-light">Financial Aid</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                Scholarships &amp; Fee Concessions
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                UPES rewards academic excellence and supports diverse learning
                communities through extensive scholarship schemes.
              </p>
            </div>

            <div className="upes-scholar-grid">
              {SCHOLARSHIPS.map((s) => (
                <div key={s.title} className="upes-scholar-card">
                  <h3 className="upes-scholar-title">{s.title}</h3>
                  <span className="upes-scholar-badge">{s.badge}</span>
                  <p className="upes-scholar-note" style={{ marginTop: "0.6rem" }}>
                    {s.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="upes-notice-box">
              <strong>Important notice on scholarships:</strong> All concessions
              apply strictly to the tuition fee component (excluding hostel,
              examination and development charges). Scholarships are
              non-stackable at entry — the single highest eligible benefit is
              awarded. Renewal in later years requires maintaining a minimum 8.5
              CGPA with zero backlogs and 75% attendance, and final sanction is
              subject to original document verification at the UPES admissions
              office.
            </div>

            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <a href="#enquire" className="upes-btn-primary">
                Get Exact Fee &amp; Scholarship Details
              </a>
            </div>
          </div>
        </section>

        {/* ================= PLACEMENTS + BRANDS ================= */}
        <section className="upes-section upes-section-gray">
          <div className="upes-container">
            <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
              <span className="upes-eyebrow-light">Career &amp; Placements</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                Placement Milestones
              </h2>
              <p className="upes-body" style={{ marginTop: "1rem" }}>
                Career-oriented programmes, practical learning and industry
                connections that prepare students for top global organisations.
              </p>
            </div>

            <div className="upes-metrics">
              <div className="upes-metric">
                <div className="upes-metric-val">₹1.3 Cr.</div>
                <div className="upes-metric-label">Highest Package Secured</div>
              </div>
              <div className="upes-metric">
                <div className="upes-metric-val">₹17.4 LPA</div>
                <div className="upes-metric-label">
                  Top 10% Average Package
                </div>
              </div>
              <div className="upes-metric">
                <div className="upes-metric-val">1,500+</div>
                <div className="upes-metric-label">
                  Faculty from IITs &amp; Ivy League
                </div>
              </div>
              <div className="upes-metric">
                <div className="upes-metric-val">60,000+</div>
                <div className="upes-metric-label">Strong UPES Community</div>
              </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
              <span className="upes-eyebrow-light">Partners</span>
              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                Hired by Top Global Brands
              </h2>
            </div>

            <div className="upes-brands" aria-hidden>
              <div className="upes-brands-track">
                {[...BRANDS, ...BRANDS].map((b, i) => (
                  <span key={`${b}-${i}`} className="upes-brand-chip">
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <p
              className="upes-fee-foot"
              style={{ marginTop: "1.2rem", textAlign: "center" }}
            >
              Brands that have recruited UPES graduates, as published by the
              university. Outcomes vary by programme and individual candidate.
            </p>

            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <a href="#enquire" className="upes-btn-primary">
                Get UPES Admission Guidance
              </a>
            </div>
          </div>
        </section>

        {/* ================= FAQS ================= */}
        <section id="faqs" className="upes-section upes-section-white">
          <div className="upes-container">
            <span className="upes-eyebrow-light">
              Frequently Asked Questions
            </span>
            <h2 className="upes-h2" style={{ marginTop: "0.5rem" }}>
              Common Queries
            </h2>
            <p
              className="upes-body"
              style={{ maxWidth: "720px", marginTop: "1rem" }}
            >
              Answers to common questions about UPES programmes, admissions,
              eligibility, fees, scholarships and counselling.
            </p>

            <div className="upes-faqs" style={{ marginTop: "2rem" }}>
              {FAQS.map(([q, a], i) => (
                <details key={q} className="upes-faq" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>

            <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
              <a href="#enquire" className="upes-btn-primary">
                Get UPES Admission Guidance
              </a>
            </div>
          </div>
        </section>
      </main>

      <HomeLeadPopup university="UPES" />

      {/* ================= FOOTER ================= */}
      <footer className="upes-footer">
        <div className="upes-container">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-7">
              <p className="upes-footer-logo">admissiondesk</p>
              <p className="upes-footer-tag">
                ADMISSION GUIDANCE · UPES · 2027–28
              </p>
              <p className="upes-footer-line mt-4">
                We provide admission guidance and counselling support for
                students exploring undergraduate and postgraduate programmes at
                UPES. Students who connect with admissiondesk receive admission
                assistance, programme guidance, scholarship information and
                zero-cost counselling.
              </p>
            </div>

            <div className="md:col-span-5">
              <p className="upes-footer-head">Speak to a Counsellor</p>
              <p className="upes-footer-line mt-3">
                <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}>
                 +91-8266963048
                </a>
              </p>
              <p className="upes-footer-line">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
              <p className="upes-footer-line mt-3">
                Dehradun, Uttarakhand
              </p>
              <p className="upes-footer-line">
                Proprietor: {SITE.proprietor}
              </p>
            </div>
          </div>

          <div className="upes-footer-bar">
            <p>
              <strong>Disclaimer</strong>: Admission Desk is an independent
              education counselling service. This page provides admission
              information and application guidance for UPES. We are not UPES and
              this is not its official website.
            </p>
            <p>
              <strong>Data Consent &amp; Usage</strong>: By submitting the form,
              you authorize the Admission Desk Counselor Team to contact you via
              call, SMS, WhatsApp or email for admission counselling.
            </p>
            <p>
              UPES: University of Petroleum and Energy Studies · Dehradun,
              Uttarakhand
            </p>
            <p>Udyam Registration Number: {SITE.udyamNumber}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
