"use client";

import React from "react";
import {
  Smartphone,
  Camera,
  ClipboardCheck,
  Film,
  PenTool,
  CalendarDays,
  BarChart3,
  Globe,
  Search,
  MapPin,
  TrendingUp,
  Layers,
  CheckCircle2,
  Sparkles,
  Megaphone,
  Mail,
} from "lucide-react";

interface RealisticFeatureIconProps {
  icon: string;
  title: string;
  className?: string;
}

export default function RealisticFeatureIcon({
  icon,
  title,
  className = "",
}: RealisticFeatureIconProps) {
  const key = icon.toLowerCase();
  const lowerTitle = title.toLowerCase();

  let IconComponent = Layers;
  let colorClasses = "bg-teal-50 text-[#0d9488] border-teal-200/70";

  if (key === "smartphone" || lowerTitle.includes("iphone") || lowerTitle.includes("mobile")) {
    IconComponent = Smartphone;
    colorClasses = "bg-sky-50 text-[#0284c7] border-sky-200/70";
  } else if (key === "photo_camera" || key === "camera_alt" || lowerTitle.includes("camera") || lowerTitle.includes("photo")) {
    IconComponent = Camera;
    colorClasses = "bg-indigo-50 text-indigo-700 border-indigo-200/70";
  } else if (key === "checklist" || key === "assignment" || key === "fact_check" || lowerTitle.includes("shot list") || lowerTitle.includes("list")) {
    IconComponent = ClipboardCheck;
    colorClasses = "bg-amber-50 text-amber-700 border-amber-200/70";
  } else if (key === "movie_edit" || key === "movie" || lowerTitle.includes("post-production") || lowerTitle.includes("editing") || lowerTitle.includes("video")) {
    IconComponent = Film;
    colorClasses = "bg-teal-50 text-[#0d9488] border-teal-200/70";
  } else if (key === "palette" || key === "brush" || lowerTitle.includes("design") || lowerTitle.includes("brand")) {
    IconComponent = PenTool;
    colorClasses = "bg-orange-50 text-orange-700 border-orange-200/70";
  } else if (key === "calendar_month" || key === "event" || lowerTitle.includes("calendar") || lowerTitle.includes("schedule")) {
    IconComponent = CalendarDays;
    colorClasses = "bg-emerald-50 text-emerald-700 border-emerald-200/70";
  } else if (key === "insights" || key === "analytics" || lowerTitle.includes("analytics") || lowerTitle.includes("report") || lowerTitle.includes("tracking")) {
    IconComponent = BarChart3;
    colorClasses = "bg-sky-50 text-[#0284c7] border-sky-200/70";
  } else if (key === "public" || key === "language" || lowerTitle.includes("website") || lowerTitle.includes("web")) {
    IconComponent = Globe;
    colorClasses = "bg-teal-50 text-[#0d9488] border-teal-200/70";
  } else if (key === "search" || lowerTitle.includes("seo") || lowerTitle.includes("search")) {
    IconComponent = Search;
    colorClasses = "bg-emerald-50 text-emerald-700 border-emerald-200/70";
  } else if (key === "location_on" || lowerTitle.includes("local") || lowerTitle.includes("map") || lowerTitle.includes("google business")) {
    IconComponent = MapPin;
    colorClasses = "bg-emerald-50 text-emerald-700 border-emerald-200/70";
  } else if (key === "trending_up" || lowerTitle.includes("growth") || lowerTitle.includes("conversion")) {
    IconComponent = TrendingUp;
    colorClasses = "bg-amber-50 text-amber-700 border-amber-200/70";
  } else if (key === "campaign" || lowerTitle.includes("ad") || lowerTitle.includes("campaign")) {
    IconComponent = Megaphone;
    colorClasses = "bg-orange-50 text-orange-700 border-orange-200/70";
  } else if (key === "mail" || lowerTitle.includes("email") || lowerTitle.includes("newsletter")) {
    IconComponent = Mail;
    colorClasses = "bg-sky-50 text-[#0284c7] border-sky-200/70";
  } else if (key === "psychology" || lowerTitle.includes("ai") || lowerTitle.includes("geo")) {
    IconComponent = Sparkles;
    colorClasses = "bg-teal-50 text-[#0d9488] border-teal-200/70";
  } else if (key === "verified") {
    IconComponent = CheckCircle2;
    colorClasses = "bg-emerald-50 text-emerald-700 border-emerald-200/70";
  }

  return (
    <div
      className={`w-12 h-12 rounded-2xl border flex items-center justify-center group-hover:scale-105 transition-transform duration-200 ${colorClasses} ${className}`}
    >
      <IconComponent className="w-6 h-6" strokeWidth={1.8} />
    </div>
  );
}
