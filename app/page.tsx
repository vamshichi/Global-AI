
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { StormTimeline } from "@/components/storm-timeline";
import { Stats } from "@/components/stats";
import { ExperiencesSection } from "@/components/experiences-section";
import { WhyAttend } from "@/components/why-attend";
import { Agenda } from "@/components/agenda";
import { SpeakersSection } from "@/components/speakers-section";
import { DelegatesSection } from "@/components/delegates-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { SponsorshipBenefits } from "@/components/SponsorshipBenefits";
import { MediaPartners } from "@/components/MediaPartners";
import ContactCTASection from "@/components/ContactCTASection";
import { Suspense } from "react";

import { RegistrationModalProvider } from "@/components/RegistrationModalProvider";

export default function Home() {
  return (
    <RegistrationModalProvider>
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-[#101827]" />}>
          <Hero />
        </Suspense>

        <StormTimeline />
        <Stats />
        <ExperiencesSection />
        <WhyAttend />

        <Suspense fallback={<div className="min-h-screen bg-[#101827]" />}>
          <Agenda />
        </Suspense>

        <Suspense fallback={<div className="min-h-screen bg-[#101827]" />}>
          <MediaPartners />
        </Suspense>

        <Suspense fallback={<div className="min-h-screen bg-[#101827]" />}>
          <SponsorshipBenefits />
        </Suspense>

        <Suspense fallback={<div className="min-h-screen bg-[#101827]" />}>
          <SpeakersSection />
        </Suspense>

        <DelegatesSection />

        <CtaSection />

        <ContactCTASection />
      </main>

      <Footer />
    </RegistrationModalProvider>
  );
}
