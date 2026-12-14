import { CaseStudyItem } from "./caseStudiesData";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  published: boolean;
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage?: string;
  content: string;
  published: boolean;
  updatedAt: string;
}

export interface CmsSiteSettings {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  address: string;
  whatsappLink: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroHighlight: string;
  heroDescription: string;
  heroPrimaryCta: string;
  ctaHeading: string;
  ctaDescription: string;
  founderName: string;
  founderTitle: string;
  founderPhoto: string;
  founderBio: string;
}

export interface CmsServiceSummary {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  pricingNote: string;
}

export interface CmsMediaItem {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
}

export interface CmsData {
  settings: CmsSiteSettings;
  caseStudies: CaseStudyItem[];
  blogs: BlogPost[];
  services: CmsServiceSummary[];
  customPages: CustomPage[];
  media: CmsMediaItem[];
  updatedAt: string;
}
