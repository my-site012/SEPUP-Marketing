import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { getCmsData } from "@/lib/cmsStore";

export const dynamic = "force-dynamic";

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const cms = await getCmsData();
  const post = cms.blogs.find((p) => p.slug === params.slug && p.published);
  if (!post) return {};
  return {
    title: { absolute: post.metaTitle || `${post.title} | Step Up Marketing Blog` },
    description: post.metaDescription || post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const cms = await getCmsData();
  const post = cms.blogs.find((p) => p.slug === params.slug && p.published);
  if (!post) notFound();

  const paragraphs = post.content
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <Header />
      <main className="w-full pt-20 pb-20 md:pb-0 bg-surface">
        <article>
          <section className="relative w-full py-14 lg:py-20 bg-[#090d1a] text-white border-b border-white/10">
            <div className="max-w-4xl mx-auto px-margin-mobile lg:px-margin space-y-5">
              <nav className="flex items-center gap-2 text-xs text-slate-400">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
                <span>/</span>
                <span className="text-teal-300 font-semibold">{post.category}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="px-3 py-1 rounded-full bg-teal-500/20 text-teal-200 font-bold border border-teal-400/25">
                  {post.category}
                </span>
                <span>{post.publishedAt}</span>
                <span>&bull;</span>
                <span>{post.readTime}</span>
                <span>&bull;</span>
                <span>By {post.author}</span>
              </div>

              <h1 className="font-headline-xl text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
                {post.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </section>

          <section className="w-full py-12 lg:py-16 bg-surface">
            <div className="max-w-4xl mx-auto px-margin-mobile lg:px-margin space-y-8">
              {post.coverImage && (
                <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200 shadow-lg">
                  <Image
                    src={post.coverImage}
                    alt={post.coverImageAlt || post.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="space-y-6 text-base sm:text-lg text-slate-700 leading-relaxed">
                {paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-8 border-t border-slate-200 flex items-center justify-between">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0d9488] hover:underline"
                >
                  &larr; Back to All Articles
                </Link>
              </div>
            </div>
          </section>
        </article>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
