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
          {/* 1. HERO */}
          <Hero settings={cms.settings} />

          {/* 2. CLIENT RESULTS & PROOF */}
          <TrustBar />

          {/* 3. SERVICES */}
          <ServicesGrid />

          {/* 4. HOW WE WORK */}
          <ProcessSection />
          <MarketingFunnel />

          {/* 5. CASE STUDIES */}
          <PortfolioGrid caseStudies={cms.caseStudies} />

          {/* 6. FOUNDER SPOTLIGHT */}
          <AboutSection />
          <ExtendedTeamBanner />
          <IndustriesGrid />
          <WhyUsSection />

          {/* 7. TESTIMONIALS */}
          <Testimonials />

          {/* CTA BANNER */}
          <CTASection settings={cms.settings} />

          {/* 8. CONTACT */}
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
