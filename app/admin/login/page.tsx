"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const json = (await res.json()) as { error?: string };
        setError(json.error || "Incorrect password");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-xl p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <Image
            src="/logo.png"
            alt="Step Up Marketing"
            width={150}
            height={50}
            className="h-10 w-auto object-contain"
          />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-[#0d9488] text-xs font-bold border border-teal-200">
            <Lock className="w-3.5 h-3.5" />
            <span>Website CMS Admin</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Sign in to Manage Content
          </h1>
          <p className="text-sm text-slate-500">
            Update pages, case studies, blog posts, services, and photos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="cms-password"
              className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5"
            >
              Admin Password
            </label>
            <input
              id="cms-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter CMS password"
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#0d9488] focus:ring-2 focus:ring-teal-500/20 outline-none text-sm"
            />
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-colors disabled:opacity-60"
          >
            <span>{loading ? "Signing in..." : "Sign In to CMS"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center border-t border-slate-100">
          <Link
            href="/"
            className="text-xs font-semibold text-slate-500 hover:text-[#0d9488]"
          >
            &larr; Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
