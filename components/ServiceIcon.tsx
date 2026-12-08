import React from "react";
import {
  Palette,
  MonitorSmartphone,
  MapPin,
  Share2,
  FileText,
  Camera,
  Target,
  Megaphone,
  Mail,
  Sparkles,
  Compass,
  Layers,
} from "lucide-react";

interface ServiceIconProps {
  id: string;
}

export default function ServiceIcon({ id }: ServiceIconProps) {
  switch (id) {
    case "branding-identity":
    case "graphic-designing":
    case "brand-strategy":
      return (
        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Palette className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "website-design-management":
    case "web-design-development":
      return (
        <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#0284c7] border border-sky-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <MonitorSmartphone className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "google-business-management":
      return (
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <MapPin className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "social-media-management":
      return (
        <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0d9488] border border-teal-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Share2 className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "content-marketing":
      return (
        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <FileText className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "photo-video-shoots":
      return (
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Camera className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "google-ads":
      return (
        <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-700 border border-orange-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Target className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "meta-ads":
    case "social-media-advertising":
      return (
        <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0d9488] border border-teal-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Megaphone className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "email-marketing":
      return (
        <div className="w-12 h-12 rounded-2xl bg-sky-50 text-[#0284c7] border border-sky-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Mail className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "geo-ai-search":
      return (
        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Sparkles className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    case "marketing-strategy-consulting":
      return (
        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Compass className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );

    default:
      return (
        <div className="w-12 h-12 rounded-2xl bg-teal-50 text-[#0d9488] border border-teal-200/70 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Layers className="w-6 h-6" strokeWidth={1.8} />
        </div>
      );
  }
}
