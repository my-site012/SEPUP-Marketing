"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Settings,
  Briefcase,
  FileText,
  Layers,
  Image as ImageIcon,
  Save,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  Upload,
  CheckCircle2,
  Download,
  Globe,
} from "lucide-react";
import type { CmsData, BlogPost, CustomPage } from "@/lib/cmsTypes";
import type { CaseStudyItem } from "@/lib/caseStudiesData";

type TabId =
  | "overview"
  | "header"
  | "footerSocials"
  | "settings"
  | "caseStudies"
  | "blogs"
  | "pages"
  | "services"
  | "testimonials"
  | "seo"
  | "tracking"
  | "media";

interface CmsDashboardProps {
  initialData: CmsData;
  githubConfigured: boolean;
}

export default function CmsDashboard({
  initialData,
  githubConfigured,
}: CmsDashboardProps) {
  const router = useRouter();
  const [data, setData] = useState<CmsData>(initialData);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  async function saveAll(nextData?: CmsData) {
    const payload = nextData || data;
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: payload }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setStatusMsg({
          type: "err",
          text: json.error || "Failed to save changes",
        });
      } else {
        setStatusMsg({
          type: "ok",
          text: json.message || "Changes saved successfully!",
        });
        router.refresh();
      }
    } catch {
      setStatusMsg({ type: "err", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess?: (url: string) => void
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = (await res.json()) as {
        ok?: boolean;
        item?: { id: string; name: string; url: string; uploadedAt: string };
        error?: string;
      };
      if (!res.ok || !json.item) {
        setStatusMsg({ type: "err", text: json.error || "Upload failed" });
      } else {
        setData((prev) => ({
          ...prev,
          media: [json.item!, ...prev.media],
        }));
        if (onSuccess) onSuccess(json.item.url);
        setStatusMsg({
          type: "ok",
          text: `Uploaded ${json.item.name} (${json.item.url})`,
        });
      }
    } catch {
      setStatusMsg({ type: "err", text: "Upload error." });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "stepup-cms-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function addNewBlog() {
    const id = `blog-${Date.now()}`;
    const newPost: BlogPost = {
      id,
      slug: `new-post-${Date.now()}`,
      title: "New Marketing Article",
      excerpt: "Short summary of this article...",
      content: "Write your full article paragraphs here.",
      coverImage: "/logo.png",
      category: "Marketing",
      author: data.settings.founderName || "Garvita Uppal",
      publishedAt: new Date().toISOString().slice(0, 10),
      readTime: "4 min read",
      published: true,
    };
    setData((prev) => ({ ...prev, blogs: [newPost, ...prev.blogs] }));
  }

  function addNewCustomPage() {
    const id = `page-${Date.now()}`;
    const newPage: CustomPage = {
      id,
      slug: `custom-page-${Date.now()}`,
      title: "New Custom Page",
      subtitle: "Subtitle for your custom page",
      content: "Add your page content here.",
      published: true,
      updatedAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      customPages: [newPage, ...prev.customPages],
    }));
  }

  function addNewCaseStudy() {
    const num = String(data.caseStudies.length + 1).padStart(2, "0");
    const newCs: CaseStudyItem = {
      slug: `new-client-${Date.now()}`,
      number: num,
      clientName: "New Client Name",
      industry: "Automotive",
      category: "Automotive",
      services: ["Website Redesign", "Paid Media"],
      headline: "How we helped this client grow",
      summary: "Concise 1-sentence summary of the project.",
      location: "Mississauga, ON",
      heroImage: "/logo.png",
      heroImageAlt: "Client showcase",
      featuredMetric: {
        label: "Key Result",
        value: "+100% Growth",
        accentColor: "text-[#0d9488]",
      },
      kpis: [
        { label: "Metric 1", value: "100+", note: "Verified result" },
      ],
      problem: "Describe the client's challenge.",
      solution: "Describe what Step Up Marketing built and executed.",
      results: "Describe the measurable impact.",
      gallery: [],
      ctaText: "Want a marketing strategy built around your business goals?",
    };
    setData((prev) => ({
      ...prev,
      caseStudies: [newCs, ...prev.caseStudies],
    }));
  }

  const navItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "header", label: "Header, Logos & Nav", icon: <Settings className="w-4 h-4" /> },
    { id: "footerSocials", label: "Footer, Address & Socials", icon: <Globe className="w-4 h-4" /> },
    { id: "settings", label: "Home, About & Contact", icon: <FileText className="w-4 h-4" /> },
    { id: "caseStudies", label: `Case Studies (${data.caseStudies.length})`, icon: <Briefcase className="w-4 h-4" /> },
    { id: "blogs", label: `Blog Posts (${data.blogs.length})`, icon: <FileText className="w-4 h-4" /> },
    { id: "pages", label: `Custom Pages (${data.customPages.length})`, icon: <Globe className="w-4 h-4" /> },
    { id: "services", label: `Services (${data.services.length})`, icon: <Layers className="w-4 h-4" /> },
    { id: "testimonials", label: `Reviews (${data.settings.testimonials.length})`, icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: "seo", label: "On-Page SEO & Alt Tags", icon: <Globe className="w-4 h-4" /> },
    { id: "tracking", label: "GSC, GA4, GTM & Pixel", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "media", label: `Photo Library (${data.media.length})`, icon: <ImageIcon className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-slate-900 text-white p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="bg-white rounded-xl p-1.5">
              <Image
                src="/logo.png"
                alt="Step Up Marketing"
                width={90}
                height={30}
                className="h-6 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-wider uppercase text-teal-300">
                CMS Studio
              </p>
              <p className="text-[11px] text-slate-400">Content Manager</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === tab.id
                    ? "bg-[#0d9488] text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 mt-6 border-t border-slate-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Action Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-30">
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">
              {navItems.find((t) => t.id === activeTab)?.label}
            </h1>
            <p className="text-xs text-slate-500">
              Storage:{" "}
              {githubConfigured
                ? "GitHub Auto-Sync Enabled (Live Vercel Publishing)"
                : "Local File Storage (data/cms-content.json)"}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => saveAll()}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-sm disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : "Save & Publish All"}</span>
            </button>
          </div>
        </header>

        {/* Status Toast */}
        {statusMsg && (
          <div className="px-6 pt-4">
            <div
              className={`p-3.5 rounded-xl text-xs font-bold flex items-center gap-2 border ${
                statusMsg.type === "ok"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-red-50 text-red-800 border-red-200"
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMsg.text}</span>
            </div>
          </div>
        )}

        {/* Tab Body */}
        <div className="p-6 space-y-6 max-w-6xl">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Case Studies", val: data.caseStudies.length, tab: "caseStudies" as TabId },
                  { label: "Blog Posts", val: data.blogs.length, tab: "blogs" as TabId },
                  { label: "Custom Pages", val: data.customPages.length, tab: "pages" as TabId },
                  { label: "Media Assets", val: data.media.length, tab: "media" as TabId },
                ].map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setActiveTab(c.tab)}
                    className="p-5 rounded-2xl bg-white border border-slate-200 text-left hover:border-teal-300 hover:shadow-md transition-all"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {c.label}
                    </p>
                    <p className="text-3xl font-extrabold text-slate-900 mt-1">
                      {c.val}
                    </p>
                  </button>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                <h2 className="text-base font-extrabold text-slate-900">
                  Quick Guide
                </h2>
                <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-5">
                  <li>
                    Edit homepage headlines, phone, email, and founder info in{" "}
                    <strong>Site Content &amp; Hero</strong>.
                  </li>
                  <li>
                    Add or update client stories, logos, and screenshots in{" "}
                    <strong>Case Studies</strong>.
                  </li>
                  <li>
                    Publish new articles to <code>/blog</code> in{" "}
                    <strong>Blog Posts</strong>, or create standalone pages at{" "}
                    <code>/p/your-slug</code> in <strong>Custom Pages</strong>.
                  </li>
                  <li>
                    Upload new photos in <strong>Photo Library</strong> and paste
                    their URLs anywhere.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* HEADER, LOGOS & NAVIGATION */}
          {activeTab === "header" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
                <h2 className="text-base font-extrabold text-slate-900">
                  Website Logos &amp; Header CTA
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Header Logo URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={data.settings.headerLogo}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, headerLogo: e.target.value },
                          }))
                        }
                        className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <label className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) =>
                              setData((prev) => ({
                                ...prev,
                                settings: { ...prev.settings, headerLogo: url },
                              }))
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Footer Logo URL
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={data.settings.footerLogo}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            settings: { ...prev.settings, footerLogo: e.target.value },
                          }))
                        }
                        className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                      />
                      <label className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
                        Upload
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (url) =>
                              setData((prev) => ({
                                ...prev,
                                settings: { ...prev.settings, footerLogo: url },
                              }))
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Header CTA Button Text
                    </label>
                    <input
                      type="text"
                      value={data.settings.headerCtaText}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, headerCtaText: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Header CTA Link
                    </label>
                    <input
                      type="text"
                      value={data.settings.headerCtaHref}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, headerCtaHref: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                    />
                  </div>
                </div>

                {/* Top Announcement Bar */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Top Announcement / Promo Bar
                    </h3>
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={data.settings.announcementEnabled}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              announcementEnabled: e.target.checked,
                            },
                          }))
                        }
                      />
                      <span>Show on Website</span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={data.settings.announcementText}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, announcementText: e.target.value },
                        }))
                      }
                      placeholder="Promo or announcement message"
                      className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={data.settings.announcementLink}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, announcementLink: e.target.value },
                        }))
                      }
                      placeholder="/contact"
                      className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Navigation Menu Links */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-slate-900">
                    Header Navigation Links
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          navItems: [
                            ...prev.settings.navItems,
                            { label: "New Link", href: "/p/faq" },
                          ],
                        },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0d9488] text-white text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Menu Item</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {data.settings.navItems.map((nav, idx) => (
                    <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={nav.label}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.settings.navItems];
                            next[idx] = { ...next[idx], label: val };
                            return {
                              ...prev,
                              settings: { ...prev.settings, navItems: next },
                            };
                          });
                        }}
                        placeholder="Label"
                        className="sm:col-span-5 px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                      <input
                        type="text"
                        value={nav.href}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.settings.navItems];
                            next[idx] = { ...next[idx], href: val };
                            return {
                              ...prev,
                              settings: { ...prev.settings, navItems: next },
                            };
                          });
                        }}
                        placeholder="/path"
                        className="sm:col-span-6 px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              navItems: prev.settings.navItems.filter((_, i) => i !== idx),
                            },
                          }))
                        }
                        className="sm:col-span-1 p-2 rounded-xl text-red-600 hover:bg-red-50 flex justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* FOOTER, ADDRESS, WHATSAPP & SOCIALS */}
          {activeTab === "footerSocials" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  Address, Phone, WhatsApp &amp; Hours
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Phone Display
                    </label>
                    <input
                      type="text"
                      value={data.settings.phoneDisplay}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, phoneDisplay: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Phone Tel (e.g. +14168735556)
                    </label>
                    <input
                      type="text"
                      value={data.settings.phoneTel}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, phoneTel: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={data.settings.whatsappNumber}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, whatsappNumber: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      WhatsApp Direct Link (https://wa.me/...)
                    </label>
                    <input
                      type="text"
                      value={data.settings.whatsappLink}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, whatsappLink: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={data.settings.email}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, email: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Business Hours
                    </label>
                    <input
                      type="text"
                      value={data.settings.hours}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, hours: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={data.settings.address}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, address: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  Social Icons &amp; Footer Copy
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(
                    [
                      ["instagram", "Instagram URL"],
                      ["facebook", "Facebook URL"],
                      ["linkedin", "Company LinkedIn URL"],
                      ["googleBusiness", "Google Business Profile URL"],
                      ["googleReviews", "Google Reviews URL"],
                      ["founderLinkedin", "Founder LinkedIn URL"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        {label}
                      </label>
                      <input
                        type="text"
                        value={data.settings.socialLinks[key]}
                        onChange={(e) =>
                          setData((prev) => ({
                            ...prev,
                            settings: {
                              ...prev.settings,
                              socialLinks: {
                                ...prev.settings.socialLinks,
                                [key]: e.target.value,
                              },
                            },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Footer Description
                  </label>
                  <textarea
                    rows={2}
                    value={data.settings.footerDescription}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          footerDescription: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    Footer Copyright Line
                  </label>
                  <input
                    type="text"
                    value={data.settings.footerCopyright}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          footerCopyright: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SITE SETTINGS & HERO */}
          {activeTab === "settings" && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(
                  [
                    ["brandName", "Brand Name"],
                    ["phoneDisplay", "Phone Display"],
                    ["email", "Contact Email"],
                    ["address", "Office Address"],
                    ["heroEyebrow", "Hero Eyebrow Badge"],
                    ["heroPrimaryCta", "Hero Primary Button Text"],
                    ["heroHeadline", "Hero Headline (Start)"],
                    ["heroHighlight", "Hero Headline (Gradient Highlight)"],
                    ["founderName", "Founder Name"],
                    ["founderTitle", "Founder Title"],
                    ["founderPhoto", "Founder Photo URL"],
                    ["ctaHeading", "Bottom CTA Heading"],
                    ["contactHeading", "Contact Section Heading"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={data.settings[key]}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, [key]: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0d9488] outline-none"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    About Mission
                  </label>
                  <textarea
                    rows={3}
                    value={data.settings.aboutMission}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, aboutMission: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">
                    About Vision
                  </label>
                  <textarea
                    rows={3}
                    value={data.settings.aboutVision}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: { ...prev.settings, aboutVision: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Contact Section Description
                </label>
                <textarea
                  rows={2}
                  value={data.settings.contactDescription}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, contactDescription: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Hero Description
                </label>
                <textarea
                  rows={3}
                  value={data.settings.heroDescription}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        heroDescription: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0d9488] outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Bottom CTA Description
                </label>
                <textarea
                  rows={2}
                  value={data.settings.ctaDescription}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        ctaDescription: e.target.value,
                      },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#0d9488] outline-none"
                />
              </div>
            </div>
          )}

          {/* CASE STUDIES MANAGER */}
          {activeTab === "caseStudies" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={addNewCaseStudy}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Case Study</span>
                </button>
              </div>

              {data.caseStudies.map((cs, idx) => (
                <div
                  key={cs.slug + idx}
                  className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-bold">
                        {cs.number}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {cs.clientName}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            caseStudies: prev.caseStudies.filter(
                              (_, i) => i !== idx
                            ),
                          }))
                        }
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                        title="Delete Case Study"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Hero Image Alt Tag (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.heroImageAlt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], heroImageAlt: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Title (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.metaTitle || ""}
                        placeholder={`${cs.clientName} Case Study | Step Up Marketing`}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], metaTitle: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Description (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.metaDescription || ""}
                        placeholder={cs.summary}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], metaDescription: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Client Name
                      </label>
                      <input
                        type="text"
                        value={cs.clientName}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], clientName: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        URL Slug
                      </label>
                      <input
                        type="text"
                        value={cs.slug}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], slug: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Website URL (optional)
                      </label>
                      <input
                        type="text"
                        value={cs.websiteUrl || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], websiteUrl: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        placeholder="https://example.com"
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Logo Image URL
                      </label>
                      <input
                        type="text"
                        value={cs.logo || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], logo: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Hero Image URL
                      </label>
                      <input
                        type="text"
                        value={cs.heroImage}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], heroImage: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Headline
                      </label>
                      <input
                        type="text"
                        value={cs.headline}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], headline: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Hero Image Alt Tag (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.heroImageAlt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], heroImageAlt: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Title (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.metaTitle || ""}
                        placeholder={`${cs.clientName} Case Study | Step Up Marketing`}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], metaTitle: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Description (SEO)
                      </label>
                      <input
                        type="text"
                        value={cs.metaDescription || ""}
                        placeholder={cs.summary}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], metaDescription: val || undefined };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-[#0284c7] mb-1">
                        Problem
                      </label>
                      <textarea
                        rows={3}
                        value={cs.problem}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], problem: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#0d9488] mb-1">
                        Solution
                      </label>
                      <textarea
                        rows={3}
                        value={cs.solution}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], solution: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-800 mb-1">
                        Impact / Results
                      </label>
                      <textarea
                        rows={3}
                        value={cs.results}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.caseStudies];
                            next[idx] = { ...next[idx], results: val };
                            return { ...prev, caseStudies: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* BLOG POSTS MANAGER */}
          {activeTab === "blogs" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={addNewBlog}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Blog Post</span>
                </button>
              </div>

              {data.blogs.map((post, idx) => (
                <div
                  key={post.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-slate-900">
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <input
                          type="checkbox"
                          checked={post.published}
                          onChange={(e) => {
                            const val = e.target.checked;
                            setData((prev) => {
                              const next = [...prev.blogs];
                              next[idx] = { ...next[idx], published: val };
                              return { ...prev, blogs: next };
                            });
                          }}
                        />
                        <span>Published</span>
                      </label>
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            blogs: prev.blogs.filter((_, i) => i !== idx),
                          }))
                        }
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Cover Image Alt Tag (SEO)
                      </label>
                      <input
                        type="text"
                        value={post.coverImageAlt || ""}
                        placeholder={post.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], coverImageAlt: val };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Title (SEO)
                      </label>
                      <input
                        type="text"
                        value={post.metaTitle || ""}
                        placeholder={post.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], metaTitle: val || undefined };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Description (SEO)
                      </label>
                      <input
                        type="text"
                        value={post.metaDescription || ""}
                        placeholder={post.excerpt}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], metaDescription: val || undefined };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={post.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], title: val };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Slug (/blog/...)
                      </label>
                      <input
                        type="text"
                        value={post.slug}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], slug: val };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Cover Image URL
                      </label>
                      <input
                        type="text"
                        value={post.coverImage}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.blogs];
                            next[idx] = { ...next[idx], coverImage: val };
                            return { ...prev, blogs: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Excerpt
                    </label>
                    <input
                      type="text"
                      value={post.excerpt}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.blogs];
                          next[idx] = { ...next[idx], excerpt: val };
                          return { ...prev, blogs: next };
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Article Content (separate paragraphs with blank line)
                    </label>
                    <textarea
                      rows={5}
                      value={post.content}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.blogs];
                          next[idx] = { ...next[idx], content: val };
                          return { ...prev, blogs: next };
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CUSTOM PAGES MANAGER */}
          {activeTab === "pages" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={addNewCustomPage}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Custom Page</span>
                </button>
              </div>

              {data.customPages.map((pg, idx) => (
                <div
                  key={pg.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <h3 className="text-base font-extrabold text-slate-900">
                      {pg.title}{" "}
                      <span className="text-xs font-mono text-slate-400">
                        (/p/{pg.slug})
                      </span>
                    </h3>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <input
                          type="checkbox"
                          checked={pg.published}
                          onChange={(e) => {
                            const val = e.target.checked;
                            setData((prev) => {
                              const next = [...prev.customPages];
                              next[idx] = { ...next[idx], published: val };
                              return { ...prev, customPages: next };
                            });
                          }}
                        />
                        <span>Published</span>
                      </label>
                      <Link
                        href={`/p/${pg.slug}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setData((prev) => ({
                            ...prev,
                            customPages: prev.customPages.filter(
                              (_, i) => i !== idx
                            ),
                          }))
                        }
                        className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Cover Image Alt Tag (SEO)
                      </label>
                      <input
                        type="text"
                        value={pg.coverImageAlt || ""}
                        placeholder={pg.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], coverImageAlt: val };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Title (SEO)
                      </label>
                      <input
                        type="text"
                        value={pg.metaTitle || ""}
                        placeholder={pg.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], metaTitle: val || undefined };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Meta Description (SEO)
                      </label>
                      <input
                        type="text"
                        value={pg.metaDescription || ""}
                        placeholder={pg.subtitle}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], metaDescription: val || undefined };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Page Title
                      </label>
                      <input
                        type="text"
                        value={pg.title}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], title: val };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        URL Slug (/p/...)
                      </label>
                      <input
                        type="text"
                        value={pg.slug}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], slug: val };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Cover Image URL (optional)
                      </label>
                      <input
                        type="text"
                        value={pg.coverImage || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.customPages];
                            next[idx] = { ...next[idx], coverImage: val };
                            return { ...prev, customPages: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Subtitle
                    </label>
                    <input
                      type="text"
                      value={pg.subtitle}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.customPages];
                          next[idx] = { ...next[idx], subtitle: val };
                          return { ...prev, customPages: next };
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 mb-1">
                      Page Content
                    </label>
                    <textarea
                      rows={5}
                      value={pg.content}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.customPages];
                          next[idx] = { ...next[idx], content: val };
                          return { ...prev, customPages: next };
                        });
                      }}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SERVICES MANAGER */}
          {activeTab === "services" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.services.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {srv.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-[#0d9488] text-[10px] font-bold">
                      {srv.badge}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={srv.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.services];
                          next[idx] = { ...next[idx], title: val };
                          return { ...prev, services: next };
                        });
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={srv.pricingNote}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.services];
                          next[idx] = { ...next[idx], pricingNote: val };
                          return { ...prev, services: next };
                        });
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={srv.description}
                    onChange={(e) => {
                      const val = e.target.value;
                      setData((prev) => {
                        const next = [...prev.services];
                        next[idx] = { ...next[idx], description: val };
                        return { ...prev, services: next };
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />

                  {/* Per-Service On-Page SEO */}
                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0d9488]">
                        On-Page SEO (/services/{srv.id})
                      </span>
                      <Link
                        href={`/services/${srv.id}`}
                        target="_blank"
                        className="text-[11px] font-bold text-slate-500 hover:text-[#0d9488] inline-flex items-center gap-1"
                      >
                        <span>View</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                        <span>Meta Title</span>
                        <span>{(srv.metaTitle || "").length} chars</span>
                      </div>
                      <input
                        type="text"
                        value={srv.metaTitle || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.services];
                            next[idx] = { ...next[idx], metaTitle: val };
                            return { ...prev, services: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                        <span>Meta Description</span>
                        <span>{(srv.metaDescription || "").length} chars</span>
                      </div>
                      <textarea
                        rows={2}
                        value={srv.metaDescription || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.services];
                            next[idx] = { ...next[idx], metaDescription: val };
                            return { ...prev, services: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        SEO Keywords (comma separated)
                      </label>
                      <input
                        type="text"
                        value={srv.keywords || ""}
                        onChange={(e) => {
                          const val = e.target.value;
                          setData((prev) => {
                            const next = [...prev.services];
                            next[idx] = { ...next[idx], keywords: val };
                            return { ...prev, services: next };
                          });
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Hero Image URL
                        </label>
                        <input
                          type="text"
                          value={srv.heroImage || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setData((prev) => {
                              const next = [...prev.services];
                              next[idx] = { ...next[idx], heroImage: val };
                              return { ...prev, services: next };
                            });
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">
                          Hero Image Alt Tag
                        </label>
                        <input
                          type="text"
                          value={srv.heroImageAlt || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setData((prev) => {
                              const next = [...prev.services];
                              next[idx] = { ...next[idx], heroImageAlt: val };
                              return { ...prev, services: next };
                            });
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TESTIMONIALS / REVIEWS MANAGER */}
          {activeTab === "testimonials" && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setData((prev) => ({
                      ...prev,
                      settings: {
                        ...prev.settings,
                        testimonials: [
                          {
                            id: `review-${Date.now()}`,
                            quote: "Great experience working with Step Up Marketing!",
                            author: "Client Name",
                            role: "Business Owner",
                            location: "Mississauga, ON",
                            initials: "CN",
                            starColor: "text-[#0d9488]",
                            avatarBg: "bg-gradient-to-r from-[#0d9488] to-[#0284c7]",
                            locationColor: "text-[#0d9488]",
                            borderColor: "border-teal-200",
                          },
                          ...prev.settings.testimonials,
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Client Review</span>
                </button>
              </div>

              {data.settings.testimonials.map((rev, idx) => (
                <div
                  key={rev.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {rev.author} — {rev.location}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setData((prev) => ({
                          ...prev,
                          settings: {
                            ...prev.settings,
                            testimonials: prev.settings.testimonials.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={rev.author}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.settings.testimonials];
                          next[idx] = { ...next[idx], author: val };
                          return { ...prev, settings: { ...prev.settings, testimonials: next } };
                        });
                      }}
                      placeholder="Author Name"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={rev.role}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.settings.testimonials];
                          next[idx] = { ...next[idx], role: val };
                          return { ...prev, settings: { ...prev.settings, testimonials: next } };
                        });
                      }}
                      placeholder="Role / Industry"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <input
                      type="text"
                      value={rev.location}
                      onChange={(e) => {
                        const val = e.target.value;
                        setData((prev) => {
                          const next = [...prev.settings.testimonials];
                          next[idx] = { ...next[idx], location: val };
                          return { ...prev, settings: { ...prev.settings, testimonials: next } };
                        });
                      }}
                      placeholder="City"
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={rev.quote}
                    onChange={(e) => {
                      const val = e.target.value;
                      setData((prev) => {
                        const next = [...prev.settings.testimonials];
                        next[idx] = { ...next[idx], quote: val };
                        return { ...prev, settings: { ...prev.settings, testimonials: next } };
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              ))}
            </div>
          )}

          {/* ON-PAGE SEO & IMAGE ALT TAGS */}
          {activeTab === "seo" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-5">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Page-by-Page Meta Titles &amp; Descriptions
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Recommended: Meta Title 50–60 chars, Meta Description 140–160 chars.
                  </p>
                </div>

                {(
                  [
                    ["home", "Homepage (/)"],
                    ["about", "About Us (/about)"],
                    ["services", "Services (/services)"],
                    ["caseStudies", "Case Studies (/case-studies)"],
                    ["blog", "Blog (/blog)"],
                    ["contact", "Contact (/contact)"],
                  ] as const
                ).map(([pageKey, pageLabel]) => {
                  const seo = data.pageSeo[pageKey];
                  return (
                    <div
                      key={pageKey}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3"
                    >
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0d9488]">
                        {pageLabel}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                            <span>Meta Title</span>
                            <span className="text-slate-400">{seo.title.length} chars</span>
                          </div>
                          <input
                            type="text"
                            value={seo.title}
                            onChange={(e) => {
                              const val = e.target.value;
                              setData((prev) => ({
                                ...prev,
                                pageSeo: {
                                  ...prev.pageSeo,
                                  [pageKey]: { ...prev.pageSeo[pageKey], title: val },
                                },
                              }));
                            }}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            OG Share Image URL
                          </label>
                          <input
                            type="text"
                            value={seo.ogImage || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setData((prev) => ({
                                ...prev,
                                pageSeo: {
                                  ...prev.pageSeo,
                                  [pageKey]: { ...prev.pageSeo[pageKey], ogImage: val },
                                },
                              }));
                            }}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] font-bold text-slate-600 mb-1">
                          <span>Meta Description</span>
                          <span className="text-slate-400">{seo.description.length} chars</span>
                        </div>
                        <textarea
                          rows={2}
                          value={seo.description}
                          onChange={(e) => {
                            const val = e.target.value;
                            setData((prev) => ({
                              ...prev,
                              pageSeo: {
                                ...prev.pageSeo,
                                [pageKey]: { ...prev.pageSeo[pageKey], description: val },
                              },
                            }));
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
                <h2 className="text-base font-extrabold text-slate-900">
                  Global Image Alt Tags
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Header Logo Alt Tag
                    </label>
                    <input
                      type="text"
                      value={data.settings.headerLogoAlt}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, headerLogoAlt: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Footer Logo Alt Tag
                    </label>
                    <input
                      type="text"
                      value={data.settings.footerLogoAlt}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, footerLogoAlt: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Founder Photo Alt Tag
                    </label>
                    <input
                      type="text"
                      value={data.settings.founderPhotoAlt}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, founderPhotoAlt: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TRACKING, ANALYTICS & PIXELS */}
          {activeTab === "tracking" && (
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Google Search Console, GA4, GTM &amp; Facebook Pixel
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Paste your IDs or verification code below and click Save &amp; Publish All. Scripts load automatically across the entire site.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold text-slate-800">
                      Google Search Console (Verification Code)
                    </label>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        data.settings.googleSiteVerification
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {data.settings.googleSiteVerification ? "Active" : "Not Set"}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={data.settings.googleSiteVerification}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          googleSiteVerification: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g. abcdef1234567890_verification_token"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                  />
                  <p className="text-[11px] text-slate-500">
                    Outputs <code>&lt;meta name=&quot;google-site-verification&quot; /&gt;</code> in <code>&lt;head&gt;</code>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold text-slate-800">
                      Google Analytics 4 (GA4 Measurement ID)
                    </label>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        data.settings.ga4MeasurementId
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {data.settings.ga4MeasurementId ? "Active" : "Not Set"}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={data.settings.ga4MeasurementId}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          ga4MeasurementId: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g. G-XXXXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                  />
                  <p className="text-[11px] text-slate-500">
                    Loads official <code>gtag.js</code> script automatically.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold text-slate-800">
                      Google Tag Manager (GTM Container ID)
                    </label>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        data.settings.gtmContainerId
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {data.settings.gtmContainerId ? "Active" : "Not Set"}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={data.settings.gtmContainerId}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          gtmContainerId: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g. GTM-XXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                  />
                  <p className="text-[11px] text-slate-500">
                    Loads GTM script + noscript fallback across all pages.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-extrabold text-slate-800">
                      Facebook / Meta Pixel ID
                    </label>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        data.settings.facebookPixelId
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {data.settings.facebookPixelId ? "Active" : "Not Set"}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={data.settings.facebookPixelId}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        settings: {
                          ...prev.settings,
                          facebookPixelId: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g. 123456789012345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-mono"
                  />
                  <p className="text-[11px] text-slate-500">
                    Initializes <code>fbq(&apos;init&apos;)</code> and tracks <code>PageView</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PHOTO / MEDIA LIBRARY */}
          {activeTab === "media" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-dashed border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Upload New Photo or Logo
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    PNG, JPG, WebP up to 8 MB. Copy the generated URL to use on
                    any page, blog, or case study.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-bold cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? "Uploading..." : "Choose Image"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e)}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {data.media.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/10] bg-slate-100">
                      <Image
                        src={m.url}
                        alt={m.name}
                        fill
                        sizes="240px"
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="p-3 border-t border-slate-100 space-y-2">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {m.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(m.url);
                          setCopiedUrl(m.url);
                          setTimeout(() => setCopiedUrl(null), 2000);
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-[11px] font-bold text-slate-700 hover:text-[#0d9488]"
                      >
                        {copiedUrl === m.url ? "Copied!" : "Copy Image URL"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
