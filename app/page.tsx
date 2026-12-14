import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import MarketingFunnel from "@/components/MarketingFunnel";
import AboutSection from "@/components/AboutSection";
import ExtendedTeamBanner from "@/components/ExtendedTeamBanner";
import ServicesGrid from "@/components/ServicesGrid";
import IndustriesGrid from "@/components/IndustriesGrid";
import ProcessSection from "@/components/ProcessSection";
import WhyUsSection from "@/components/WhyUsSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getCmsData();
  const seo = cms.pageSeo.home;
  return {
    title: { absolute: seo.title },
    description: seo.description,
    openGraph: {
      title: seo.title,
      description: seo.description,
      images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
    },
  };
}

export default async function HomePage() {
  const cms = await getCmsData();

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        <div className="flex flex-col w-full">
          {/* SECTION 1: HERO SECTION */}
          <Hero settings={cms.settings} />

          {/* SECTION 2: CANADIAN LOCAL PROOF STRIP */}
          <TrustBar />

          {/* SECTION 3: 4-PILLAR CUSTOMER LIFECYCLE (ATTRACT, ENGAGE, CONVERT, RETAIN) */}
          <MarketingFunnel />

          {/* SECTION 4: ABOUT US & FOUNDER SPOTLIGHT (GARVITA UPPAL) */}
          <AboutSection />

          {/* SECTION 5: "YOUR EXTENDED MARKETING TEAM" BANNER */}
          <ExtendedTeamBanner />

          {/* SECTION 6: 11 CORE SERVICES */}
          <ServicesGrid />

          {/* SECTION 7: SPECIALIZED CANADIAN SMB VERTICALS */}
          <IndustriesGrid />

          {/* SECTION 8: 4-STEP HONEST PROCESS */}
          <ProcessSection />

          {/* SECTION 9: WHY CLIENTS CHOOSE US (7 USPS) */}
          <WhyUsSection />

          {/* SECTION 10: PORTFOLIO & WORK SAMPLES */}
          <PortfolioGrid caseStudies={cms.caseStudies} />

          {/* SECTION 11: TESTIMONIALS & REVIEWS (GOOGLE & LINKEDIN) */}
          <Testimonials />

          {/* SECTION 12: CALL TO ACTION BANNER */}
          <CTASection settings={cms.settings} />

          {/* SECTION 13: CONTACT & MISSISSAUGA OFFICE LOCATION */}
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
