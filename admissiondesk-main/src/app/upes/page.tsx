import { SITE } from "@/lib/site";
import type { Metadata } from "next";
import "./upes.css";
import { Header } from "@/components/Header";
import { Suspense } from "react";
import { ThemedLeadForm } from "@/components/college/ThemedLeadForm";
import { HomeLeadPopup } from "@/components/HomeLeadPopup";

export const metadata: Metadata = {
  title: "UPES Dehradun: Courses, Fees, Admission & Placements",
  description:
    "Explore UPES Dehradun courses, fees, scholarships, admission process, placements and career opportunities. Get expert admission counselling from Admission Desk.",
  alternates: {
    canonical: "/upes",
  },
};

export default function UpesPage() {
  return (
     <>
    <main className="upes-root">
  <Header />

  {/* HERO SECTION */}
  <section className="upes-hero">
    <div className="upes-container">
      <div className="upes-breadcrumb">
        Admission Desk / Universities / UPES Dehradun
      </div>

      <div className="upes-hero-inner">
        <div className="upes-hero-content">
          <span className="upes-hero-eyebrow">
            UPES Dehradun
          </span>

          <h1 className="upes-hero-title">
            Build Your
            <br />
            Future at{" "}
            <span className="upes-hero-accent">UPES</span>
          </h1>

          <p className="upes-hero-sub">
            Explore industry-focused undergraduate and postgraduate
            programs at UPES and take the next step toward your career.
          </p>

          <div className="upes-hero-cta">
            <a href="#apply" className="upes-btn-primary">
              Apply Now
            </a>

            <a href="#programs" className="upes-btn-ghost">
              Explore Programs
            </a>
          </div>
        </div>

        <div className="upes-hero-card">
          <span className="upes-hero-card-eyebrow">
            Admissions 2027
          </span>

          <h2 className="upes-hero-card-title">
            Get Admission Guidance
          </h2>

          <p className="upes-hero-card-line">
            Talk to our admission counsellors and get help choosing
            the right UPES program.
          </p>

          <a href="#apply" className="upes-hero-card-cta">
            Get Counselling →
          </a>
        </div>
      </div>
    </div>
  </section>
            {/* QUICK STATS */}
      <section className="upes-section upes-section-gray">
        <div className="upes-container">
          <div className="upes-stats-card">
            <div className="upes-stat">
              <div className="upes-stat-value">2003</div>
              <div className="upes-stat-label">
                Year Established
              </div>
            </div>

            <div className="upes-stat">
              <div className="upes-stat-value">19K+</div>
              <div className="upes-stat-label">
                Students
              </div>
            </div>

            <div className="upes-stat">
              <div className="upes-stat-value">100+</div>
              <div className="upes-stat-label">
                Programs
              </div>
            </div>

            <div className="upes-stat">
              <div className="upes-stat-value">150+</div>
              <div className="upes-stat-label">
                Specialisations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT UPES */}
      <section
        id="about"
        className="upes-section upes-section-white"
      >
        <div className="upes-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            {/* IMAGE */}
            <div className="upes-section-img">
              <img
                src="/colleges/upes/campus.jpg"
                alt="UPES Dehradun campus"
                className="upes-img-fill"
              />
            </div>

            {/* CONTENT */}
            <div>
              <div className="upes-eyebrow-light">
                About UPES
              </div>

              <h2 className="upes-h2" style={{ marginTop: "0.6rem" }}>
                A Future-Focused University in Dehradun
              </h2>

              <p
                className="upes-body"
                style={{ marginTop: "1.4rem" }}
              >
                UPES is a multidisciplinary private university in
                Dehradun, Uttarakhand, established through the UPES
                Act, 2003. The university offers undergraduate,
                postgraduate and doctoral programs across multiple
                academic disciplines.
              </p>

              <p
                className="upes-body"
                style={{ marginTop: "1rem" }}
              >
                With a strong focus on industry-oriented education,
                interdisciplinary learning and career development,
                UPES provides students with opportunities to build
                specialised knowledge and practical skills for
                evolving career paths.
              </p>

              <ul
                className="upes-bullets"
                style={{ marginTop: "1.5rem" }}
              >
                <li>
                  Industry-focused academic programs
                </li>

                <li>
                  Seven academic schools across diverse disciplines
                </li>

                <li>
                  Two major campuses in Dehradun — Bidholi and Kandoli
                </li>

                <li>
                  Opportunities for interdisciplinary learning and
                  global exposure
                </li>
              </ul>

              <a
                href="#programs"
                className="upes-btn-primary"
                style={{
                  display: "inline-block",
                  marginTop: "1.5rem",
                }}
              >
                Explore Programs
              </a>
            </div>
          </div>
        </div>
      </section>
            {/* =========================
          WHY CHOOSE UPES
      ========================== */}
      <section
        id="why-upes"
        className="upes-section upes-section-gray"
      >
        <div className="upes-container">

          {/* SECTION HEADING */}
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 3rem" }}>
            <div className="upes-eyebrow-light">
              WHY CHOOSE UPES
            </div>

            <h2
              className="upes-h2"
              style={{ marginTop: "0.6rem" }}
            >
              Why Choose UPES for Higher Education?
            </h2>

            <p
              className="upes-body"
              style={{ marginTop: "1rem" }}
            >
              UPES combines industry-focused education, specialised
              programs and practical learning to help students prepare
              for the changing demands of the professional world.
            </p>
          </div>


          {/* WHY UPES CARDS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
            }}
          >

            {/* CARD 1 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
                
              </div>

              <h3 className="upes-feature-title">
                Industry-Focused Education
              </h3>

              <p className="upes-feature-text">
                Learn through programs designed around industry
                requirements, practical skills and emerging career
                opportunities.
              </p>
            </div>


            {/* CARD 2 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
               
              </div>

              <h3 className="upes-feature-title">
                Diverse Programs
              </h3>

              <p className="upes-feature-text">
                Choose from a wide range of undergraduate,
                postgraduate and doctoral programs across multiple
                academic disciplines.
              </p>
            </div>


            {/* CARD 3 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
                
              </div>

              <h3 className="upes-feature-title">
                Practical Learning
              </h3>

              <p className="upes-feature-text">
                Develop practical knowledge through projects,
                experiential learning and opportunities to apply
                classroom concepts.
              </p>
            </div>


            {/* CARD 4 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
                
              </div>

              <h3 className="upes-feature-title">
                Global Exposure
              </h3>

              <p className="upes-feature-text">
                Gain exposure to global perspectives and
                opportunities that can support your academic and
                professional growth.
              </p>
            </div>


            {/* CARD 5 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
                
              </div>

              <h3 className="upes-feature-title">
                Modern Campus
              </h3>

              <p className="upes-feature-text">
                Study in a university environment designed to
                support learning, collaboration, innovation and
                student development.
              </p>
            </div>


            {/* CARD 6 */}
            <div className="upes-feature-card">
              <div className="upes-feature-icon">
                
              </div>

              <h3 className="upes-feature-title">
                Career-Focused Approach
              </h3>

              <p className="upes-feature-text">
                Build relevant skills and knowledge with a focus on
                career readiness and long-term professional growth.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* =========================
          UPES PROGRAMS
      ========================== */}
      <section
        id="programs"
        className="upes-section upes-section-white"
      >
        <div className="upes-container">

          {/* SECTION HEADING */}
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 3rem" }}>
            <div className="upes-eyebrow-light">
              UPES PROGRAMS
            </div>

            <h2
              className="upes-h2"
              style={{ marginTop: "0.6rem" }}
            >
              Explore Programs at UPES
            </h2>

            <p
              className="upes-body"
              style={{ marginTop: "1rem" }}
            >
              Explore undergraduate and postgraduate programs offered
              across different academic disciplines at UPES.
            </p>
          </div>


          {/* PROGRAM CARDS */}
          <div className="upes-program-grid">

            {/* ENGINEERING */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                01
              </div>

              <h3 className="upes-program-title">
                Engineering & Technology
              </h3>

              <p className="upes-program-text">
                Explore technology-driven programs designed to
                develop engineering knowledge, technical skills and
                problem-solving abilities.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>


            {/* MANAGEMENT */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                02
              </div>

              <h3 className="upes-program-title">
                Business & Management
              </h3>

              <p className="upes-program-text">
                Build business knowledge and leadership skills through
                management-focused undergraduate and postgraduate
                programs.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>


            {/* COMPUTER SCIENCE */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                03
              </div>

              <h3 className="upes-program-title">
                Computer Science & IT
              </h3>

              <p className="upes-program-text">
                Develop expertise in computing, software,
                data-driven technologies and emerging digital
                fields.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>


            {/* DESIGN */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                04
              </div>

              <h3 className="upes-program-title">
                Design
              </h3>

              <p className="upes-program-text">
                Explore creative and design-focused education with
                opportunities to develop visual, creative and
                industry-relevant skills.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>


            {/* LAW */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                05
              </div>

              <h3 className="upes-program-title">
                Law
              </h3>

              <p className="upes-program-text">
                Develop a strong foundation in legal studies with
                programs focused on contemporary legal and
                professional requirements.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>


            {/* LIBERAL STUDIES */}
            <div className="upes-program-card">
              <div className="upes-program-number">
                06
              </div>

              <h3 className="upes-program-title">
                Liberal Studies
              </h3>

              <p className="upes-program-text">
                Build interdisciplinary knowledge and develop
                communication, analytical and critical-thinking
                skills.
              </p>

              <a
                href="#apply"
                className="upes-program-link"
              >
                View Programs →
              </a>
            </div>

          </div>


          {/* PROGRAM CTA */}
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <a
              href="#apply"
              className="upes-btn-primary"
            >
              Get Program & Admission Details
            </a>
          </div>

        </div>
      </section>
      <section id="apply" className="upes-section upes-section-apply">
  <div className="upes-container">
    <div style={{ maxWidth: "560px", margin: "0 auto" }}>
      <div className="upes-form-card">
        <span className="upes-eyebrow-light">
          ADMISSIONS OPEN
        </span>

        <h2 className="upes-form-title">
          Talk to an Admissions Counsellor
        </h2>

        <p className="upes-form-sub">
          Get personalised guidance on UPES programmes, eligibility,
          admission process, fees and counselling.
        </p>

        <Suspense fallback={null}>
          <ThemedLeadForm
            university="UPES"
            buttonLabel="Get Admission Details"
            successText="An admissiondesk counsellor will reach out with UPES programme, eligibility, admission and counselling details."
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
</section>
      <section id="schools" className="upes-section upes-section-white">
  <div className="upes-container">
    <span className="upes-eyebrow-light">EXPLORE UPES</span>

    <h2 className="upes-h2">
      Schools & Courses
    </h2>

    <p
      className="upes-body"
      style={{ maxWidth: "720px", marginTop: "1rem" }}
    >
      Explore diverse academic programmes across engineering, business,
      computer science, design, law and other emerging fields at UPES.
    </p>

    <div className="upes-school-grid">
      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Engineering
        </h3>
        <p className="upes-school-count">
          Engineering & Technology programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Computer Science
        </h3>
        <p className="upes-school-count">
          Computer Science & IT programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Business
        </h3>
        <p className="upes-school-count">
          Business & Management programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Design
        </h3>
        <p className="upes-school-count">
          Design & Creative programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Law
        </h3>
        <p className="upes-school-count">
          Law & Legal Studies programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Liberal Studies
        </h3>
        <p className="upes-school-count">
          Liberal Arts & Humanities programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Health Sciences
        </h3>
        <p className="upes-school-count">
          Health & Life Sciences programmes
        </p>
      </div>

      <div className="upes-school-card">
        <h3 className="upes-school-name">
          School of Modern Media
        </h3>
        <p className="upes-school-count">
          Media, Communication & Journalism programmes
        </p>
      </div>
    </div>
  </div>
</section>
      <section id="fees" className="upes-section upes-section-gray">
  <div className="upes-container">
    <span className="upes-eyebrow-light">FEES & FINANCIAL SUPPORT</span>

    <h2 className="upes-h2">
      UPES Fee Structure
    </h2>

    <p
      className="upes-body"
      style={{ maxWidth: "720px", marginTop: "1rem" }}
    >
      UPES programme fees vary depending on the course, academic level
      and specialisation. Get detailed fee information and admission
      guidance for your preferred programme.
    </p>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "1.5rem",
        marginTop: "2.5rem",
      }}
    >
      {/* Undergraduate */}
      <div className="upes-fee-card">
        <h3 className="upes-fee-title">
          Undergraduate Programmes
        </h3>

        <table className="upes-fee-table">
          <thead>
            <tr>
              <th>Programme</th>
              <th>Fee Details</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Engineering & Technology</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Computer Science & IT</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Business & Management</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Design</td>
              <td>Programme-wise</td>
            </tr>
          </tbody>
        </table>

        <p className="upes-fee-foot">
          Fees may vary by programme, specialisation and academic year.
          Contact an admission counsellor for the latest fee structure.
        </p>
      </div>

      {/* Postgraduate */}
      <div className="upes-fee-card">
        <h3 className="upes-fee-title">
          Postgraduate Programmes
        </h3>

        <table className="upes-fee-table">
          <thead>
            <tr>
              <th>Programme</th>
              <th>Fee Details</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Engineering & Technology</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Computer Science & IT</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Business & Management</td>
              <td>Programme-wise</td>
            </tr>

            <tr>
              <td>Law & Legal Studies</td>
              <td>Programme-wise</td>
            </tr>
          </tbody>
        </table>

        <p className="upes-fee-foot">
          For exact programme-wise tuition and other applicable charges,
          speak with an admission counsellor.
        </p>
      </div>
    </div>

    {/* Scholarships */}
    <div style={{ marginTop: "4rem" }}>
      <span className="upes-eyebrow-light">SCHOLARSHIPS</span>

      <h2 className="upes-h2" style={{ marginTop: "0.5rem" }}>
        Scholarships & Financial Support
      </h2>

      <p
        className="upes-body"
        style={{ maxWidth: "720px", marginTop: "1rem" }}
      >
        Eligible students may explore scholarship opportunities based
        on academic performance, entrance examinations and other
        applicable criteria.
      </p>

      <div className="upes-scholar-grid">
        <div className="upes-scholar-card">
          <h3 className="upes-scholar-title">
            Academic Scholarships
          </h3>

          <p className="upes-scholar-note">
            Scholarships may be available to students demonstrating
            strong academic performance.
          </p>
        </div>

        <div className="upes-scholar-card">
          <h3 className="upes-scholar-title">
            Entrance-Based Scholarships
          </h3>

          <p className="upes-scholar-note">
            Eligible candidates may receive scholarship benefits based
            on applicable entrance examination performance.
          </p>
        </div>

        <div className="upes-scholar-card">
          <h3 className="upes-scholar-title">
            Merit-Based Support
          </h3>

          <p className="upes-scholar-note">
            Merit-based opportunities may be available for qualifying
            students across selected programmes.
          </p>
        </div>

        <div className="upes-scholar-card">
          <h3 className="upes-scholar-title">
            Other Opportunities
          </h3>

          <p className="upes-scholar-note">
            Additional scholarship or financial assistance options may
            depend on programme and eligibility criteria.
          </p>
        </div>
      </div>
    </div>

    {/* CTA */}
    <div
      style={{
        marginTop: "2.5rem",
        textAlign: "center",
      }}
    >
      <a href="#apply" className="upes-btn-primary">
        Get Exact Fee & Scholarship Details
      </a>
    </div>
  </div>
</section>
      <section id="placements" className="upes-section upes-section-white">
  <div className="upes-container">
    <span className="upes-eyebrow-light">
      CAREER & PLACEMENTS
    </span>

    <h2 className="upes-h2">
      Placements & Career Outcomes
    </h2>

    <p
      className="upes-body"
      style={{ maxWidth: "720px", marginTop: "1rem" }}
    >
      UPES focuses on preparing students for industry through
      career-oriented programmes, practical learning and opportunities
      to connect with organisations across different sectors.
    </p>

    <div className="upes-outcomes-grid">

      <div className="upes-outcome-card">
        <h3 className="upes-outcome-name">
          Industry Exposure
        </h3>

        <p className="upes-outcome-line">
          Practical Learning
        </p>

        <p className="upes-outcome-note">
          Students get opportunities to develop practical knowledge
          through projects, industry interaction and experiential
          learning.
        </p>
      </div>

      <div className="upes-outcome-card">
        <h3 className="upes-outcome-name">
          Career Preparation
        </h3>

        <p className="upes-outcome-line">
          Professional Skills
        </p>

        <p className="upes-outcome-note">
          Career-focused learning helps students build communication,
          problem-solving and professional skills for the workplace.
        </p>
      </div>

      <div className="upes-outcome-card">
        <h3 className="upes-outcome-name">
          Industry Connections
        </h3>

        <p className="upes-outcome-line">
          Industry Interaction
        </p>

        <p className="upes-outcome-note">
          Students can gain exposure to industry professionals and
          organisations through events, interactions and career
          activities.
        </p>
      </div>

      <div className="upes-outcome-card">
        <h3 className="upes-outcome-name">
          Career Opportunities
        </h3>

        <p className="upes-outcome-line">
          Diverse Career Paths
        </p>

        <p className="upes-outcome-note">
          Students can explore career opportunities across multiple
          industries depending on their programme, skills and
          professional interests.
        </p>
      </div>

    </div>

    <div className="upes-placement-meta">
      <div>
        <strong className="upes-stat-value">
          Industry
        </strong>
        <p className="upes-stat-label">
          Focused Learning
        </p>
      </div>

      <div>
        <strong className="upes-stat-value">
          Career
        </strong>
        <p className="upes-stat-label">
          Development Support
        </p>
      </div>

      <div>
        <strong className="upes-stat-value">
          Practical
        </strong>
        <p className="upes-stat-label">
          Learning Experience
        </p>
      </div>

      <div>
        <strong className="upes-stat-value">
          Global
        </strong>
        <p className="upes-stat-label">
          Career Perspective
        </p>
      </div>
    </div>

    <div
      style={{
        marginTop: "2.5rem",
        textAlign: "center",
      }}
    >
      <a href="#apply" className="upes-btn-primary">
        Get UPES Admission Guidance
      </a>
    </div>
  </div>
</section>
      <section id="faqs" className="upes-section upes-section-gray">
  <div className="upes-container">
    <span className="upes-eyebrow-light">
      FREQUENTLY ASKED QUESTIONS
    </span>

    <h2 className="upes-h2">
      UPES FAQs
    </h2>

    <p
      className="upes-body"
      style={{ maxWidth: "720px", marginTop: "1rem" }}
    >
      Find answers to common questions about UPES programmes,
      admissions, eligibility, fees, scholarships and counselling.
    </p>

    <div className="upes-faqs">

      <details className="upes-faq">
        <summary>
          What programmes does UPES offer?
        </summary>

        <p>
          UPES offers a wide range of undergraduate and postgraduate
          programmes across areas such as engineering and technology,
          computer science, business and management, design, law,
          liberal studies and other emerging fields.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          How can I apply for admission to UPES?
        </summary>

        <p>
          Students can explore the programme of their choice, check
          the applicable eligibility requirements and follow the
          admission process for that programme. You can also contact
          an admission counsellor for personalised guidance.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          What are the eligibility criteria for UPES programmes?
        </summary>

        <p>
          Eligibility requirements vary depending on the programme
          and level of study. Students should check the specific
          eligibility criteria applicable to their selected programme
          before applying.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          Does UPES offer scholarships?
        </summary>

        <p>
          Yes, scholarship opportunities may be available for
          eligible students based on factors such as academic
          performance, entrance performance and other applicable
          criteria. Scholarship availability and requirements can
          vary by programme and admission cycle.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          What is the fee structure at UPES?
        </summary>

        <p>
          Fees vary according to the programme, course structure and
          admission cycle. For exact programme-wise fee details,
          students can connect with an admission counsellor for the
          latest information.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          How can I get UPES admission counselling?
        </summary>

        <p>
          You can submit your details through the admission enquiry
          form on this page. An admission counsellor can then guide
          you regarding programmes, eligibility, admission process,
          fees and available scholarship opportunities.
        </p>
      </details>

      <details className="upes-faq">
        <summary>
          Can I get help choosing the right UPES programme?
        </summary>

        <p>
          Yes. Admission counselling can help students understand
          different programme options and choose a course based on
          their academic background, interests and career goals.
        </p>
      </details>

    </div>

    <div
      style={{
        marginTop: "2.5rem",
        textAlign: "center",
      }}
    >
      <a href="#apply" className="upes-btn-primary">
        Get UPES Admission Guidance
      </a>
    </div>
  </div>
</section>
    
</main>

 <HomeLeadPopup university="UPES" />
      <footer className="upes-footer">
  <div className="upes-container">

    <div className="grid md:grid-cols-12 gap-10">

      {/* ABOUT ADMISSION DESK */}
      <div className="md:col-span-7">
        <p className="upes-footer-logo">
          admissiondesk
        </p>

        <p className="upes-footer-tag">
          ADMISSION GUIDANCE · UPES · 2027–28
        </p>

        <p className="upes-footer-line mt-4">
          We provide admission guidance and counselling support for
          students exploring undergraduate and postgraduate programmes
          at UPES. Students who connect with admissiondesk receive
          admission assistance, programme guidance, scholarship
          information and zero-cost counselling.
        </p>
      </div>

      {/* CONTACT */}
      <div className="md:col-span-5">
        <p className="upes-footer-head">
          Speak to a Counsellor
        </p>

        <p className="upes-footer-line mt-3">
          <a href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}>
            {SITE.phone}
          </a>
        </p>

        <p className="upes-footer-line">
          <a href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </p>

        <p className="upes-footer-line mt-3">
          Dehradun, Uttarakhand
        </p>

        <p className="upes-footer-line">
          Proprietor: {SITE.proprietor}
        </p>
      </div>

    </div>

    {/* FOOTER BAR */}
    <div className="upes-footer-bar">

      <p>
        <strong>Disclaimer</strong>: Admission Desk is an independent
        education counselling service. This page provides admission
        information and application guidance for UPES.
        We are not UPES and this is not its official website.
      </p>

      <p>
        <strong>Data Consent &amp; Usage</strong>: By submitting the
        form, you authorize the Admission Desk Counselor Team to
        contact you via call, SMS, WhatsApp or email for admission
        counselling.
      </p>

      <p>
        UPES: University of Petroleum and Energy Studies ·
        Dehradun, Uttarakhand
      </p>

      <p>
        Udyam Registration Number: {SITE.udyamNumber}
      </p>

    </div>

  </div>
</footer>

   </> 
  );
}
