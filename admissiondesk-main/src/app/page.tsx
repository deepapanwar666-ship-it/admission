import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Partners } from "@/components/Partners";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { CTABand } from "@/components/CTABand";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { HomeLeadPopup } from "@/components/HomeLeadPopup";
import { StructuredData } from "@/components/StructuredData";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admission Counselling in Dehradun | admissiondesk",
  description:
    "Free admission counselling and application assistance for students exploring UPES and Uttaranchal University in Uttarakhand.",
  alternates: { canonical: SITE.url },
};

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />
      <main>
        {/* Trust first → value second → sell colleges last */}
        <Hero />
        <TrustBar />
        <Problem />
        <Solution />
        <Testimonials />
        <Partners />
        <WhyChooseUs />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
      {/* Homepage counselling CTAs and university cards open the lead form modal. */}
      <HomeLeadPopup autoOpen={false} />
    </>
  );
}
