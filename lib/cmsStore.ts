import fs from "fs";
import path from "path";
import { CmsData } from "./cmsTypes";
import { BRAND, FOUNDER_INFO, NAV_ITEMS, SERVICES, TESTIMONIALS } from "./constants";
import { CASE_STUDIES } from "./caseStudiesData";
import { SERVICES_DATA } from "./servicesData";

const DATA_FILE = path.join(process.cwd(), "data", "cms-content.json");

export function getDefaultCmsData(): CmsData {
  return {
    settings: {
      brandName: BRAND.name,
      tagline: BRAND.tagline,
      headerLogo: BRAND.headerLogo,
      headerLogoAlt: "Step Up Marketing Logo",
      footerLogo: BRAND.footerLogo,
      footerLogoAlt: "Step Up Marketing Logo",
      headerCtaText: "Let's Talk",
      headerCtaHref: "/contact",
      navItems: NAV_ITEMS.map((n) => ({ label: n.label, href: n.href })),
      phoneDisplay: BRAND.phoneDisplay,
      phoneTel: BRAND.phoneTel,
      email: BRAND.email,
      address: BRAND.address,
      hours: BRAND.hours,
      whatsappNumber: BRAND.whatsappNumber,
      whatsappLink: BRAND.whatsappLink,
      socialLinks: {
        instagram: BRAND.socialLinks.instagram,
        facebook: BRAND.socialLinks.facebook,
        linkedin: BRAND.socialLinks.linkedin,
        googleBusiness: BRAND.socialLinks.googleBusiness,
        googleReviews: BRAND.googleReviewsUrl,
        founderLinkedin: BRAND.socialLinks.founderLinkedin,
      },
      footerDescription: `${BRAND.tagline}. Boutique digital marketing agency based in Mississauga, Ontario, supporting growing businesses across the Greater Toronto Area and Canada.`,
      footerCopyright: `© ${new Date().getFullYear()} Step Up Marketing. All rights reserved.`,
      heroEyebrow: "Mississauga & GTA Digital Marketing",
      heroHeadline: "Honest Marketing That Helps",
      heroHighlight: "Local Businesses Grow",
      heroDescription:
        "We work alongside business owners across Mississauga and the GTA to build websites, run ads that actually convert, and show up where your customers are looking.",
      heroPrimaryCta: "Book a Free Call",
      ctaHeading: "Need a Hand With Your Marketing?",
      ctaDescription:
        "Tell us where your business is right now. We'll give you an honest look at what's working, what isn't, and a practical plan that fits your budget.",
      founderName: FOUNDER_INFO.name,
      founderTitle: FOUNDER_INFO.title,
      founderPhoto: FOUNDER_INFO.photo,
      founderPhotoAlt: "Garvita Uppal - Founder & Principal Consultant at Step Up Marketing",
      founderBio: FOUNDER_INFO.bio,
      aboutMission: FOUNDER_INFO.mission,
      aboutVision: FOUNDER_INFO.vision,
      contactHeading: "Let's Talk About Your Business.",
      contactDescription:
        "Whether you need a full marketing strategy, a new website, or ongoing hands-on management, we're here to help you scale with confidence.",
      announcementEnabled: false,
      announcementText: "Now booking Q1 Strategy Calls for Mississauga & GTA businesses.",
      announcementLink: "/contact",
      seoTitle: "Step Up Marketing | Supporting Businesses Ready to Scale with Marketing",
      seoDescription:
        "Boutique digital marketing agency in Mississauga & GTA supporting growing businesses with practical marketing strategies, creative solutions, and hands-on execution.",
      googleSiteVerification: "",
      ga4MeasurementId: "",
      gtmContainerId: "",
      facebookPixelId: "",
      testimonials: TESTIMONIALS,
    },
    pageSeo: {
      home: {
        title: "Step Up Marketing | Honest Digital Marketing in Mississauga & GTA",
        description:
          "Boutique digital marketing agency in Mississauga & GTA helping local businesses grow with websites, Google Ads, Meta Ads, and SEO.",
        ogImage: "/founder.png",
      },
      about: {
        title: "About Us | Step Up Marketing - Mississauga & GTA Marketing Partner",
        description:
          "Learn about Step Up Marketing, founder Garvita Uppal, our boutique Canadian approach, and hands-on marketing execution.",
        ogImage: "/founder.png",
      },
      services: {
        title: "Digital Marketing Services in Mississauga & GTA | Step Up Marketing",
        description:
          "Explore our 11 core marketing services: Branding, Websites, Google Business Profile, Social Media, Content, Google Ads, Meta Ads, Email, and Strategy.",
        ogImage: "/logo.png",
      },
      caseStudies: {
        title: "Case Studies & Client Work | Step Up Marketing",
        description:
          "Real businesses. Real challenges. Explore how Step Up Marketing helps brands across Ontario build visibility and generate leads.",
        ogImage: "/logo.png",
      },
      blog: {
        title: "Marketing Blog & Practical Guides | Step Up Marketing",
        description:
          "Straightforward marketing guides, local SEO tips, and paid advertising insights for small and medium-sized businesses.",
        ogImage: "/logo.png",
      },
      contact: {
        title: "Contact Us | Step Up Marketing - Mississauga & GTA",
        description:
          "Book a free strategy call with Step Up Marketing in Mississauga, Ontario. Call +1 (416) 873-5556 or chat on WhatsApp.",
        ogImage: "/logo.png",
      },
    },
    caseStudies: CASE_STUDIES,
    blogs: [
      {
        id: "blog-1",
        slug: "how-local-businesses-win-google-maps-mississauga",
        title: "How Local Businesses in Mississauga Win on Google Maps",
        excerpt:
          "Practical steps to optimize your Google Business Profile, earn genuine reviews, and turn local searches into phone calls.",
        content: `When someone in Mississauga searches for a service near them, Google Maps is usually the first thing they see. Showing up in the top three local results—often called the Map Pack—can drive consistent calls without paying for every click.

Start with the basics: make sure your business name, address, and phone number match everywhere online. Choose the most accurate primary category, add real photos of your team and storefront, and post updates regularly.

Reviews matter just as much as keywords. Ask happy customers right after a job is done, and reply to every review—good or bad—with a helpful, human response.

Finally, connect your profile to a fast, clear website page that answers what the visitor searched for and makes it effortless to book or call.`,
        coverImage: "/case-studies/valet-quick-lube/drive/valet-chatham-03.jpg",
        category: "Local SEO",
        author: "Garvita Uppal",
        publishedAt: "2026-12-01",
        readTime: "4 min read",
        published: true,
      },
      {
        id: "blog-2",
        slug: "meta-ads-vs-google-ads-for-small-businesses",
        title: "Meta Ads vs. Google Ads: Where Should Small Businesses Start?",
        excerpt:
          "A plain-English breakdown of when to capture existing search demand on Google and when to build awareness on Instagram and Facebook.",
        content: `One of the most common questions we hear from business owners is whether they should put their budget into Google Ads or Meta (Facebook & Instagram) Ads.

Google Search Ads work best when people already know what they need and are actively looking for it—like "gutter cleaning near me" or "auto repair Mississauga." You are meeting high-intent buyers right at the moment they are ready to call.

Meta Ads shine when you want to introduce your business to local homeowners or drivers who aren't searching yet, or when your offer is visual—such as home renovations, seasonal car wash memberships, or beauty services.

In many cases, pairing both—using Meta to build local awareness and Google Search to capture ready-to-buy leads—gives small businesses the steadiest pipeline.`,
        coverImage: "/case-studies/two-boys-and-a-toolkit/drive/2b1t-pressure-washing.webp",
        category: "Paid Advertising",
        author: "Garvita Uppal",
        publishedAt: "2026-12-05",
        readTime: "5 min read",
        published: true,
      },
    ],
    services: SERVICES.map((s) => {
      const detail = SERVICES_DATA.find((d) => d.slug === s.id);
      return {
        id: s.id,
        title: s.title,
        shortTitle: s.shortTitle,
        description: s.description,
        badge: s.badge,
        pricingNote: s.pricingNote,
        metaTitle: detail?.metaTitle || `${s.title} | Step Up Marketing`,
        metaDescription: detail?.metaDescription || s.description,
        keywords: detail?.keywords?.join(", ") || "",
        heroImage: detail?.heroImage || "",
        heroImageAlt: detail?.title || s.title,
      };
    }),
    customPages: [
      {
        id: "page-faq",
        slug: "faq",
        title: "Frequently Asked Questions",
        subtitle: "Straight answers about how we work, pricing, and timelines.",
        content: `How do we get started?
Book a quick discovery call. We'll review your current website, ads, and goals—and give you honest feedback with zero pressure.

Do you lock clients into long-term contracts?
No. We believe in earning your business every month through clear communication and measurable work.

Can we start with just one service?
Yes. Many clients start with a website refresh, Google Business Profile optimization, or a seasonal ad campaign before expanding.`,
        published: true,
        updatedAt: new Date().toISOString(),
      },
    ],
    media: [
      {
        id: "media-1",
        name: "Founder Portrait",
        url: "/founder.png",
        uploadedAt: "2026-12-01T00:00:00.000Z",
      },
      {
        id: "media-2",
        name: "Step Up Marketing Logo",
        url: "/logo.png",
        uploadedAt: "2026-12-01T00:00:00.000Z",
      },
      {
        id: "media-3",
        name: "Two Boys Team Hero",
        url: "/case-studies/two-boys-and-a-toolkit/drive/2b1t-team-hero.webp",
        uploadedAt: "2026-12-01T00:00:00.000Z",
      },
      {
        id: "media-4",
        name: "Valet Quick Lube Storefront",
        url: "/case-studies/valet-quick-lube/drive/valet-chatham-03.jpg",
        uploadedAt: "2026-12-01T00:00:00.000Z",
      },
    ],
    updatedAt: new Date().toISOString(),
  };
}

export async function getCmsData(): Promise<CmsData> {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<CmsData>;
      const defaults = getDefaultCmsData();
      return {
        ...defaults,
        ...parsed,
        settings: {
          ...defaults.settings,
          ...(parsed.settings || {}),
          socialLinks: {
            ...defaults.settings.socialLinks,
            ...(parsed.settings?.socialLinks || {}),
          },
          navItems: parsed.settings?.navItems?.length
            ? parsed.settings.navItems
            : defaults.settings.navItems,
          testimonials: parsed.settings?.testimonials?.length
            ? parsed.settings.testimonials
            : defaults.settings.testimonials,
        },
        pageSeo: {
          ...defaults.pageSeo,
          ...(parsed.pageSeo || {}),
        },
        caseStudies: parsed.caseStudies?.length ? parsed.caseStudies : defaults.caseStudies,
        blogs: parsed.blogs ?? defaults.blogs,
        services: parsed.services?.length
          ? parsed.services.map((ps) => {
              const def = defaults.services.find((ds) => ds.id === ps.id);
              return { ...def, ...ps };
            })
          : defaults.services,
        customPages: parsed.customPages ?? defaults.customPages,
        media: parsed.media ?? defaults.media,
      };
    }
  } catch {
    // Fallback to defaults if file cannot be read
  }
  return getDefaultCmsData();
}

async function commitFileToGitHub(
  repoPath: string,
  base64Content: string,
  message: string
): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || "my-site012/SEPUP-Marketing";
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token) {
    return { ok: false, error: "GITHUB_TOKEN not configured" };
  }

  const apiUrl = `https://api.github.com/repos/${repo}/contents/${repoPath}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "step-up-marketing-cms",
  };

  let sha: string | undefined;
  const getRes = await fetch(`${apiUrl}?ref=${branch}`, { headers });
  if (getRes.ok) {
    const existing = (await getRes.json()) as { sha?: string };
    sha = existing.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message,
      content: base64Content,
      branch,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    return { ok: false, error: `GitHub API ${putRes.status}: ${errText}` };
  }
  return { ok: true };
}

export async function saveCmsData(
  data: CmsData
): Promise<{ savedLocally: boolean; syncedToGitHub: boolean; message: string }> {
  const payload: CmsData = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  const jsonString = JSON.stringify(payload, null, 2);

  let savedLocally = false;
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, jsonString, "utf8");
    savedLocally = true;
  } catch {
    savedLocally = false;
  }

  let syncedToGitHub = false;
  if (process.env.GITHUB_TOKEN) {
    const gh = await commitFileToGitHub(
      "data/cms-content.json",
      Buffer.from(jsonString, "utf8").toString("base64"),
      "CMS update: data/cms-content.json"
    );
    syncedToGitHub = gh.ok;
    if (!gh.ok && !savedLocally) {
      return {
        savedLocally: false,
        syncedToGitHub: false,
        message: gh.error || "Failed to save to GitHub",
      };
    }
  }

  if (!savedLocally && !syncedToGitHub) {
    return {
      savedLocally: false,
      syncedToGitHub: false,
      message:
        "Read-only filesystem detected (Vercel). Add GITHUB_TOKEN in Vercel Environment Variables to save & auto-publish directly from /admin, or use Export JSON.",
    };
  }

  return {
    savedLocally,
    syncedToGitHub,
    message: syncedToGitHub
      ? "Saved and synced to GitHub (Vercel will auto-deploy)."
      : "Saved locally to data/cms-content.json.",
  };
}

export async function saveUploadedMedia(
  filename: string,
  buffer: Buffer
): Promise<{ url: string; syncedToGitHub: boolean; error?: string }> {
  const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
  const relPath = `public/uploads/${safeName}`;
  const publicUrl = `/uploads/${safeName}`;

  let savedLocally = false;
  try {
    const absPath = path.join(process.cwd(), relPath);
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, buffer);
    savedLocally = true;
  } catch {
    savedLocally = false;
  }

  let syncedToGitHub = false;
  if (process.env.GITHUB_TOKEN) {
    const gh = await commitFileToGitHub(
      relPath,
      buffer.toString("base64"),
      `CMS media upload: ${safeName}`
    );
    syncedToGitHub = gh.ok;
    if (!gh.ok && !savedLocally) {
      return { url: "", syncedToGitHub: false, error: gh.error };
    }
  }

  if (!savedLocally && !syncedToGitHub) {
    return {
      url: "",
      syncedToGitHub: false,
      error:
        "Cannot write file on read-only Vercel filesystem without GITHUB_TOKEN. Configure GITHUB_TOKEN in Vercel Environment Variables.",
    };
  }

  return { url: publicUrl, syncedToGitHub };
}
