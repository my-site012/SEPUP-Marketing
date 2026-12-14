import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { getCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

interface CustomPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: CustomPageProps): Promise<Metadata> {
  const cms = await getCmsData();
  const page = cms.customPages.find(
    (p) => p.slug === params.slug && p.published
  );
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle || `${page.title} | Step Up Marketing` },
    description: page.metaDescription || page.subtitle,
  };
}

export default async function CustomCmsPage({ params }: CustomPageProps) {
  const cms = await getCmsData();
  const page = cms.customPages.find(
    (p) => p.slug === params.slug && p.published
  );
  if (!page) notFound();

  const blocks = page.content
    .split(/\n\n+/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        <section className="relative w-full py-16 lg:py-22 bg-[#090d1a] text-white border-b border-white/10">
          <div className="max-w-4xl mx-auto px-margin-mobile lg:px-margin space-y-4">
            <nav className="flex items-center gap-2 text-xs text-slate-400">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <span className="text-teal-300 font-semibold">{page.title}</span>
            </nav>
            <h1 className="font-headline-xl text-3xl sm:text-5xl font-extrabold tracking-tight">
              {page.title}
            </h1>
            {page.subtitle && (
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {page.subtitle}
              </p>
            )}
          </div>
        </section>

        <section className="w-full py-14 lg:py-20 bg-surface">
          <div className="max-w-4xl mx-auto px-margin-mobile lg:px-margin space-y-8">
            {page.coverImage && (
              <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg">
                <Image
                  src={page.coverImage}
                  alt={page.coverImageAlt || page.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed">
              {blocks.map((block, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {block}
                </p>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
