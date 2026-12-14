import { CaseStudyItem } from "./caseStudiesData";
import { TestimonialItem } from "./constants";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverImageAlt?: string;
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
  metaTitle?: string;
  metaDescription?: string;
  subtitle: string;
  coverImage?: string;
  coverImageAlt?: string;
  content: string;
  published: boolean;
  updatedAt: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface CmsPageSeoMap {
  home: PageSeoMeta;
  about: PageSeoMeta;
  services: PageSeoMeta;
  caseStudies: PageSeoMeta;
  blog: PageSeoMeta;
  contact: PageSeoMeta;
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
  headerLogoAlt: string;
  footerLogo: string;
  footerLogoAlt: string;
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
  founderPhotoAlt: string;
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
  googleSiteVerification: string;
  ga4MeasurementId: string;
  gtmContainerId: string;
  facebookPixelId: string;
  testimonials: TestimonialItem[];
}

export interface CmsServiceSummary {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  pricingNote: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  heroImage?: string;
  heroImageAlt?: string;
}

export interface CmsMediaItem {
  id: string;
  name: string;
  alt?: string;
  url: string;
  uploadedAt: string;
}

export interface CmsData {
  settings: CmsSiteSettings;
  pageSeo: CmsPageSeoMap;
  caseStudies: CaseStudyItem[];
  blogs: BlogPost[];
  services: CmsServiceSummary[];
  customPages: CustomPage[];
  media: CmsMediaItem[];
  updatedAt: string;
}
