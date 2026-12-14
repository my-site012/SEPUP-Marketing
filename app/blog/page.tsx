import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { getCmsData } from "@/lib/cmsStore";
import { BRAND } from "@/lib/constants";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Marketing Blog & Practical Guides | Step Up Marketing",
  },
  description:
    "Straightforward marketing guides, local SEO tips, and paid advertising insights for small and medium-sized businesses.",
  alternates: {
    canonical: "https://www.stepupmarketing.ca/blog",
  },
  openGraph: {
    title: "Blog | Step Up Marketing",
    description:
      "Practical digital marketing guides for Mississauga & GTA businesses.",
    url: "https://www.stepupmarketing.ca/blog",
    siteName: BRAND.name,
  },
};

export default async function BlogIndexPage() {
  const cms = await getCmsData();
  const posts = cms.blogs.filter((p) => p.published);

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        <section className="relative w-full py-16 lg:py-22 bg-[#090d1a] text-white border-b border-white/10 overflow-hidden">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(78,205,196,0.18),transparent_60%)] pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[1440px] mx-auto px-margin-mobile lg:px-margin text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#4ecdc4]/15 text-teal-200 font-label-eyebrow text-[11px] uppercase tracking-wider border border-[#4ecdc4]/30 mb-4 font-bold">
              <span className="w-2 h-2 rounded-full bg-[#4ecdc4]" />
              Insights &amp; Guides
            </span>
            <h1 className="font-headline-xl text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-2 max-w-3xl mx-auto">
              Practical Marketing Advice, Minus the Jargon.
            </h1>
            <p className="font-body-lead text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mt-4">
              Honest articles on websites, Google Maps, paid ads, and what actually works for growing businesses.
            </p>
          </div>
        </section>

        <section className="w-full py-16 lg:py-20 bg-surface">
          <div className="max-w-[1440px] mx-auto px-margin-mobile lg:px-margin">
            {posts.length === 0 ? (
              <div className="text-center py-16 rounded-3xl bg-slate-50 border border-slate-200">
                <p className="text-slate-600 font-medium">
                  No published blog posts yet. Add your first post in{" "}
                  <Link href="/admin" className="text-[#0d9488] font-bold underline">
                    /admin
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative w-full aspect-[16/10] bg-slate-100 overflow-hidden">
                        <Image
                          src={post.coverImage || "/logo.png"}
                          alt={post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-slate-900 shadow-xs">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                          <span>{post.publishedAt}</span>
                          <span>&bull;</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h2 className="text-xl font-extrabold text-slate-900 group-hover:text-[#0d9488] transition-colors leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold text-[#0d9488]">
                      <span>By {post.author}</span>
                      <span className="inline-flex items-center gap-1 group-hover:underline">
                        Read Article &rarr;
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
