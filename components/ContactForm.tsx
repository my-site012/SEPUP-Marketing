"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  SERVICE_CHECKBOX_OPTIONS,
  INDUSTRY_DROPDOWN_OPTIONS,
} from "@/lib/servicesData";

interface ContactFormProps {
  defaultService?: string;
  formTitle?: string;
  formSubtitle?: string;
}

export default function ContactForm({
  defaultService,
  formTitle = "Request Strategy Evaluation",
  formSubtitle = "Receive a comprehensive organic and technical growth blueprint with zero commitments.",
}: ContactFormProps) {
  const router = useRouter();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "Real Estate",
    service: "Search Engine Optimization (SEO)",
    url: "",
    message: "",
  });

  useEffect(() => {
    if (defaultService) {
      const match = SERVICE_CHECKBOX_OPTIONS.find((s) =>
        s.toLowerCase().includes(defaultService.toLowerCase()) ||
        defaultService.toLowerCase().includes(s.toLowerCase())
      );
      if (match) {
        setFormData((prev) => ({ ...prev, service: match }));
      } else {
        setFormData((prev) => ({ ...prev, service: defaultService }));
      }
    }
  }, [defaultService]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      industry: "Real Estate",
      service: "Search Engine Optimization (SEO)",
      url: "",
      message: "",
    });
    router.push("/thank-you");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-teal-500/20 shadow-xl">
      <div className="mb-4 sm:mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-on-surface">
          {formTitle}
        </h3>
        <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
          {formSubtitle}
        </p>
      </div>

      <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit} id="growth-inquiry-form">
        {/* Name and Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-name"
            >
              Full Name *
            </label>
            <input
              id="lead-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
              placeholder="e.g. Julian Henderson"
              required
              type="text"
            />
          </div>
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-email"
            >
              Business Email *
            </label>
            <input
              id="lead-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
              placeholder="julian@enterprise.com"
              required
              type="email"
            />
          </div>
        </div>

        {/* Phone and Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-phone"
            >
              Phone Number *
            </label>
            <input
              id="lead-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
              placeholder="+1 416-873-5556"
              required
              type="tel"
            />
          </div>
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-company"
            >
              Company / Brand Name *
            </label>
            <input
              id="lead-company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
              placeholder="Vanguard Holdings Ltd."
              required
              type="text"
            />
          </div>
        </div>

        {/* Industry and Website URL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-industry"
            >
              Industry / Sector *
            </label>
            <select
              id="lead-industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
            >
              {INDUSTRY_DROPDOWN_OPTIONS.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
              htmlFor="lead-url"
            >
              Current Website / Social URL
            </label>
            <input
              id="lead-url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
              placeholder="https://example.com"
              type="url"
            />
          </div>
        </div>

        {/* Service Dropdown */}
        <div>
          <label
            className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
            htmlFor="lead-service"
          >
            Which service are you interested in? *
          </label>
          <div className="relative">
            <select
              id="lead-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all appearance-none cursor-pointer pr-10"
              required
            >
              {SERVICE_CHECKBOX_OPTIONS.map((serviceName) => (
                <option key={serviceName} value={serviceName}>
                  {serviceName}
                </option>
              ))}
              <option value="Full-Funnel Growth Suite (All Services)">
                Full-Funnel Growth Suite (All Services)
              </option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
              <span className="material-symbols-outlined text-[20px]">expand_more</span>
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            className="block text-[13px] sm:text-sm text-on-surface font-semibold mb-1"
            htmlFor="lead-message"
          >
            Growth Goals &amp; Current Bottlenecks
          </label>
          <textarea
            id="lead-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 text-on-surface text-sm sm:text-base placeholder:text-outline focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#f87b7b] focus:border-teal-500 shadow-sm transition-all"
            placeholder="Tell us about your target pipeline, budget range, and timeline..."
            rows={3}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 pb-6 sm:pb-0">
          <button
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-slate-900 via-slate-800 to-[#0f766e] hover:opacity-95 text-on-primary font-bold shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-sm sm:text-base"
            type="submit"
          >
            <span>Send Strategy Request</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              send
            </span>
          </button>
          <div className="flex items-center justify-center sm:justify-start gap-2 text-on-surface-variant text-[11px] sm:text-xs">
            <span className="material-symbols-outlined text-[15px] text-[#0d9488]" aria-hidden="true">
              lock
            </span>
            <span>Mutual NDA executed automatically</span>
          </div>
        </div>

        {/* Form Confirmation Feedback */}
        {isSubmitted && (
          <div
            className="p-4 rounded-xl bg-teal-50 border border-teal-500/30 text-[#0d9488] font-label-md text-label-md flex items-center gap-3 animate-in fade-in duration-200"
            role="status"
            aria-live="polite"
          >
            <span className="material-symbols-outlined text-[#0d9488] text-[22px]" aria-hidden="true">
              check_circle
            </span>
            <span>
              Thank you! Your growth blueprint request has been received. A Step Up Marketing director will contact you within 4 hours.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}
