import { CaseStudyItem } from "./caseStudiesData";
import { TestimonialItem } from "./constants";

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

export interface CmsNavItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface CmsSocialLinks {
  instagram: string;
  facebook: string;
  linkedin: string;
  googleBusiness: string;
  googleReviews: string;
  founderLinkedin: string;
}

export interface CmsSiteSettings {
  brandName: string;
  tagline: string;
  headerLogo: string;
  footerLogo: string;
  headerCtaText: string;
  headerCtaHref: string;
  navItems: CmsNavItem[];
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  address: string;
  hours: string;
  whatsappNumber: string;
  whatsappLink: string;
  socialLinks: CmsSocialLinks;
  footerDescription: string;
  footerCopyright: string;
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
  aboutMission: string;
  aboutVision: string;
  contactHeading: string;
  contactDescription: string;
  announcementEnabled: boolean;
  announcementText: string;
  announcementLink: string;
  seoTitle: string;
  seoDescription: string;
  testimonials: TestimonialItem[];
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
