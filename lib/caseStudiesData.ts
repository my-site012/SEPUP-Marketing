export type CaseStudyCategory =
  | "All"
  | "Automotive"
  | "Home Services"
  | "Real Estate"
  | "Healthcare"
  | "Beauty & Wellness";

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
  "All",
  "Automotive",
  "Home Services",
  "Real Estate",
  "Healthcare",
  "Beauty & Wellness",
];

export interface CaseStudyKPI {
  label: string;
  value: string;
  note?: string;
}

export interface CaseStudyGalleryItem {
  src: string;
  alt: string;
  caption: string;
  span?: "full" | "half";
}

export interface CaseStudyItem {
  slug: string;
  number: string;
  clientName: string;
  logo?: string;
  metaTitle?: string;
  metaDescription?: string;
  industry: string;
  category: Exclude<CaseStudyCategory, "All">;
  services: string[];
  headline: string;
  summary: string;
  location: string;
  websiteUrl?: string;
  heroImage: string;
  heroImageAlt: string;
  featuredMetric: {
    label: string;
    value: string;
    accentColor: string;
  };
  kpis: CaseStudyKPI[];
  problem: string;
  solution: string;
  results: string;
  isCreativeShowcase?: boolean;
  gallery: CaseStudyGalleryItem[];
  externalLinks?: { label: string; url: string }[];
  ctaText: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "valet-car-wash",
    number: "01",
    clientName: "Valet Car Wash",
    logo: "/case-studies/valet-car-wash/drive/vcw-logo.png",
    industry: "Automotive",
    category: "Automotive",
    services: [
      "Website Redesign",
      "Social Media",
      "Paid Media",
      "Email Marketing",
      "Branding",
      "SEO & Blogs",
    ],
    headline: "Connecting 11 locations under one strong brand experience",
    summary:
      "Unified 11 separate car wash locations under a single cohesive website, membership journey, and multi-channel social & paid media system.",
    location: "Ontario (11 Locations)",
    websiteUrl: "https://washmycar.ca",
    heroImage: "/case-studies/valet-car-wash/image26.png",
    heroImageAlt: "Valet Car Wash multi-location brand and digital campaign showcase",
    featuredMetric: {
      label: "Organic Views",
      value: "1.8M+ Views",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Organic Views", value: "1.8M", note: "Educational & informative content" },
      { label: "Non-Follower Reach", value: "+92%", note: "Increase in views from non-followers" },
      { label: "Engagement", value: "+90%", note: "Increase in social engagement" },
      { label: "Instagram Growth", value: "+70%", note: "Annual follower growth" },
    ],
    problem:
      "Running a multi-location car wash business brings a marketing challenge: each location has its own services, pricing and promotions, but customers should still recognize one brand. Valet’s previous digital setup used separate microsites and an inconsistent journey between online and in-store experiences. Online membership sign-up was also missing from the journey.",
    solution:
      "Step Up Marketing supported end-to-end strategy and execution, including a restructured website with location-specific information, consistent design and navigation, and a clearer membership experience. Beyond the website, we brought the brand together through coordinated social media, email, paid campaigns and on-site materials across 11 locations. Social content balanced car-care education, offers, memberships and location-specific updates.",
    results:
      "The organic social media overview of educational and informative content delivered 1.8 million organic views, a 92% increase in views from non-followers, a 90% increase in engagement, and 70% annual growth in Instagram followers. Paid campaign activity also drove strong awareness, promotional offer redemptions, and website lead generation across key Ontario markets.",
    gallery: [
      {
        src: "/case-studies/valet-car-wash/image13.png",
        alt: "Valet Car Wash Meta Ads branding campaign metrics",
        caption: "Meta Ads Branding Campaign — 51,739 link clicks, 1.29M+ impressions, 513K+ reach",
        span: "full",
      },
      {
        src: "/case-studies/valet-car-wash/image3.png",
        alt: "Valet Car Wash location-specific free wash offer campaign results",
        caption: "Location-Specific Paid Offer Campaigns — St. Catharines & Kitchener website leads",
        span: "full",
      },
      {
        src: "/case-studies/valet-car-wash/image26.png",
        alt: "Valet Car Wash social creative example 1",
        caption: "Cohesive Brand & Promotional Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/image25.png",
        alt: "Valet Car Wash social creative example 2",
        caption: "Location & Membership Messaging",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/image19.png",
        alt: "Valet Car Wash social creative example 3",
        caption: "Seasonal Offer & Car-Care Education",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/image4.png",
        alt: "Valet Car Wash social creative example 4",
        caption: "On-Site & Digital Visual Alignment",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/valet-1.jpg",
        alt: "Valet Car Wash salt-free diet winter campaign creative",
        caption: "Seasonal Winter Campaign — Salt-Free Diet Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/vcw-2.jpg",
        alt: "Valet Car Wash proud Canadian company brand post",
        caption: "Proud Canadian Company Brand Positioning",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/vcw-3.jpg",
        alt: "Valet Car Wash promotional graphic",
        caption: "Multi-Location Promotional Creative",
        span: "half",
      },
    ],
    externalLinks: [
      { label: "Visit Website (washmycar.ca)", url: "https://www.washmycar.ca" },
      { label: "Instagram Showcase Post 1", url: "https://www.instagram.com/p/DdmrA1SFxiw/?img_index=1" },
      { label: "Instagram Showcase Post 2", url: "https://www.instagram.com/p/DC9Uv67NFU6/" },
      { label: "Instagram Showcase Post 3", url: "https://www.instagram.com/p/C-xZyi7OX5b/" },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "valet-quick-lube",
    number: "02",
    clientName: "Valet Quick Lube / Valvoline Quick Lube",
    logo: "/case-studies/valet-quick-lube/drive/vql-logo.png",
    industry: "Automotive Services",
    category: "Automotive",
    services: [
      "Local Paid Social",
      "Seasonal Promotions",
      "Google Business Profile",
    ],
    headline: "Making seasonal service offers visible to drivers in three Ontario markets",
    summary:
      "Location-focused social media advertising and local search visibility across Cambridge, South Mississauga, and Chatham.",
    location: "Cambridge, South Mississauga & Chatham, ON",
    heroImage: "/case-studies/valet-quick-lube/drive/valet-chatham-03.jpg",
    heroImageAlt: "Valet Quick Lube service centre storefront in Chatham",
    featuredMetric: {
      label: "Markets Covered",
      value: "3 Ontario Cities",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Target Markets", value: "3 Cities", note: "Cambridge, South Mississauga & Chatham" },
      { label: "Campaign Focus", value: "Local Footfall", note: "Seasonal oil & maintenance offers" },
      { label: "Channel Mix", value: "Paid Social + Maps", note: "Geo-targeted creative" },
    ],
    problem:
      "For a quick-lube business, being convenient and top of mind matters. Drivers often postpone routine vehicle maintenance until a timely reminder or relevant offer prompts a visit. Across Cambridge, South Mississauga and Chatham, Valet Quick Lube / Valvoline Quick Lube needed to keep seasonal promotions visible to local drivers and encourage more in-store visits.",
    solution:
      "Step Up Marketing supported location-focused social media advertising to promote seasonal service offers to drivers in the markets surrounding the three quick-lube locations. Campaign messages were built around timely service needs and the value of visiting a nearby centre, with creative adapted for each location and promotion.",
    results:
      "The campaigns provided a consistent paid-social channel for promoting seasonal offers across Cambridge, South Mississauga and Chatham, paired with strong local Google Maps visibility to capture nearby drivers searching for quick oil change services.",
    isCreativeShowcase: true,
    gallery: [
      {
        src: "/case-studies/valet-quick-lube/image34.png",
        alt: "Google Maps local search visibility for Valet Quick Lube in Mississauga",
        caption: "Local Google Maps visibility for 'quick lube mississauga'",
        span: "full",
      },
      {
        src: "/case-studies/valet-quick-lube/image33.jpg",
        alt: "Valet Quick Lube promotional visual",
        caption: "Seasonal Service Offer Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-quick-lube/image23.png",
        alt: "Valet Quick Lube campaign graphic",
        caption: "Geo-Targeted Paid Social Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-quick-lube/image9.jpg",
        alt: "Valet Quick Lube service centre visual",
        caption: "Local Service Centre Collateral",
        span: "half",
      },
      {
        src: "/case-studies/valet-quick-lube/drive/valet-chatham-03.jpg",
        alt: "Valet Quick Lube Chatham service bay storefront",
        caption: "Chatham Service Centre Storefront & Bay Signage",
        span: "full",
      },
      {
        src: "/case-studies/valet-quick-lube/drive/vql-1.webp",
        alt: "Valet Quick Lube service visual 1",
        caption: "Service Bay & Technician Operations",
        span: "half",
      },
      {
        src: "/case-studies/valet-quick-lube/drive/vql-2.webp",
        alt: "Valet Quick Lube service visual 2",
        caption: "Express Oil Change Customer Experience",
        span: "half",
      },
      {
        src: "/case-studies/valet-quick-lube/image11.jpg",
        alt: "Valet Quick Lube seasonal campaign asset",
        caption: "Driver Reminder & Maintenance Promotion",
        span: "half",
      },
    ],
    ctaText: "Need to bring more local customers through the door? Let’s make your next promotion work harder.",
  },
  {
    slug: "two-boys-and-a-toolkit",
    number: "03",
    clientName: "Two Boys and a Toolkit",
    logo: "/case-studies/two-boys-and-a-toolkit/drive/tbt-logo.webp",
    industry: "Home Services",
    category: "Home Services",
    services: [
      "Meta Ads",
      "Google Ads",
      "Website Support & SEO",
      "Google Business Profile",
    ],
    headline: "From seasonal visibility to measurable customer enquiries",
    summary:
      "Seasonal Meta & Google Ads paired with website SEO and Google Business Profile optimization to drive year-round home service leads.",
    location: "Greater Toronto Area (GTA)",
    websiteUrl: "https://twoboysandatoolkit.com",
    heroImage: "/case-studies/two-boys-and-a-toolkit/drive/2b1t-team-hero.webp",
    heroImageAlt: "Two Boys and a Toolkit team and service truck",
    featuredMetric: {
      label: "Meta + Google",
      value: "205 Leads & Conversions",
      accentColor: "text-[#ea580c]",
    },
    kpis: [
      { label: "Meta Ads Leads", value: "154", note: "Lead-form enquiries generated" },
      { label: "Google Conversions", value: "51", note: "High-intent search conversions" },
      { label: "Total Impressions", value: "769K+", note: "Across seasonal Meta campaigns" },
    ],
    problem:
      "As a service-based business, Two Boys and a Toolkit needed to improve its online visibility and become more discoverable across its service areas while generating demand for seasonal services. The company also needed support with digital advertising and lead generation, alongside ongoing website management and SEO.",
    solution:
      "Step Up Marketing built a seasonal advertising approach across Meta and Google Ads. Spring and summer creative promoted window washing and pressure cleaning, supported by awareness and lead-generation campaigns. Fall activity shifted towards gutter cleaning and higher-intent conversions, supported by website optimization and Google Business Profile setup.",
    results:
      "The multi-channel seasonal campaigns generated 154 leads through Meta Ads, 51 Google Ads conversions, and over 769,000 impressions across the GTA service area.",
    gallery: [
      {
        src: "/case-studies/two-boys-and-a-toolkit/image18.png",
        alt: "Two Boys and a Toolkit Meta Ads Manager campaign results",
        caption: "Meta Ads Manager — 154 Lead Form submissions & 769K+ impressions across awareness and lead campaigns",
        span: "full",
      },
      {
        src: "/case-studies/two-boys-and-a-toolkit/drive/2b1t-team-hero.webp",
        alt: "Two Boys and a Toolkit crew with branded service vehicle",
        caption: "Branded Team & Service Vehicle Photography",
        span: "half",
      },
      {
        src: "/case-studies/two-boys-and-a-toolkit/drive/2b1t-pressure-washing.webp",
        alt: "Two Boys and a Toolkit pressure washing deck service",
        caption: "Pressure Washing Service Action Shot",
        span: "half",
      },
      {
        src: "/case-studies/two-boys-and-a-toolkit/image10.png",
        alt: "Two Boys and a Toolkit Google Search Ad previews",
        caption: "Google Search Ads — Seasonal messaging for Gutter Cleaning, Window Washing & Pressure Washing",
        span: "full",
      },
    ],
    externalLinks: [
      { label: "Visit Website (twoboysandatoolkit.com)", url: "https://twoboysandatoolkit.com" },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "dixie-matheson-service-centre",
    number: "04",
    clientName: "Dixie Matheson Service Centre",
    logo: "/case-studies/dixie-matheson-service-centre/drive/dmss-logo.png",
    industry: "Automotive",
    category: "Automotive",
    services: ["Meta Ads", "Promotional Creative", "Local Awareness"],
    headline: "Helping a trusted local service centre reach new customers",
    summary:
      "Heritage-led social advertising and targeted promotional offers connecting 40+ years of local trust with new Mississauga drivers.",
    location: "Mississauga, ON",
    heroImage: "/case-studies/dixie-matheson-service-centre/image6.png",
    heroImageAlt: "Dixie Matheson Service Centre Since 1983 Facebook Ad creative",
    featuredMetric: {
      label: "Campaign Reach",
      value: "238K+ Local Reach",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Ad Reach", value: "238,663", note: "Reported in August Norm & Jody campaign" },
      { label: "Heritage", value: "Since 1983", note: "40+ years of community trust" },
      { label: "Format", value: "Creative Showcase", note: "Meta & Google Search visibility" },
    ],
    problem:
      "After more than four decades serving its community, Dixie Matheson Service Centre had a strong base of loyal customers. The business challenge was not credibility; it was reaching more people who had yet to use the service centre.",
    solution:
      "Step Up Marketing developed social advertising that put the company’s longstanding experience front and centre while introducing clear reasons to book. Creative highlighted the business’s history alongside service-specific promotions, including a seniors’ service offer and repair discount.",
    results:
      "The heritage-focused 'Norm & Jody — Serving cars for over 40 years' campaign reached 238,663 local users on Meta, supported by Google Search ad visibility and timely promotional creatives.",
    isCreativeShowcase: true,
    gallery: [
      {
        src: "/case-studies/dixie-matheson-service-centre/image2.png",
        alt: "Dixie Matheson Meta Ads reach metrics",
        caption: "Meta Ads Manager — 238,663 local reach on heritage campaign",
        span: "full",
      },
      {
        src: "/case-studies/dixie-matheson-service-centre/image6.png",
        alt: "Dixie Matheson Since 1983 Meta Ad creative",
        caption: "Lead Creative — Highlighting 40+ years of trusted mechanics",
        span: "half",
      },
      {
        src: "/case-studies/dixie-matheson-service-centre/image5.png",
        alt: "Dixie Matheson Google Search Ad preview",
        caption: "Google Search Visibility — 'Auto repair shop in Mississauga'",
        span: "half",
      },
      {
        src: "/case-studies/dixie-matheson-service-centre/image32.png",
        alt: "Dixie Matheson promotional offer creative 1",
        caption: "Service Promotion Creative",
        span: "half",
      },
      {
        src: "/case-studies/dixie-matheson-service-centre/image15.png",
        alt: "Dixie Matheson promotional offer creative 2",
        caption: "Targeted Seasonal Offer Creative",
        span: "half",
      },
      {
        src: "/case-studies/dixie-matheson-service-centre/image7.png",
        alt: "Dixie Matheson promotional offer creative 3",
        caption: "Actionable Booking Offer Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/valet-1.jpg",
        alt: "Valet Car Wash salt-free diet winter campaign creative",
        caption: "Seasonal Winter Campaign — Salt-Free Diet Creative",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/vcw-2.jpg",
        alt: "Valet Car Wash proud Canadian company brand post",
        caption: "Proud Canadian Company Brand Positioning",
        span: "half",
      },
      {
        src: "/case-studies/valet-car-wash/drive/vcw-3.jpg",
        alt: "Valet Car Wash promotional graphic",
        caption: "Multi-Location Promotional Creative",
        span: "half",
      },
    ],
    externalLinks: [
      { label: "Google Business Profile", url: "https://share.google/pvMhiRJcE4A4b6rD0" },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "dream-country-cottages",
    number: "05",
    clientName: "Dream Country Cottages",
    industry: "Cottage Development / Real Estate",
    category: "Real Estate",
    services: ["Meta Ads", "Brand Awareness", "Lead Generation"],
    headline: "Creating awareness and enquiries for an off-market cottage project",
    summary:
      "Introductory carousel and video lead-form campaigns generating direct buyer enquiries for luxury Muskoka cottages.",
    location: "Muskoka, Ontario",
    heroImage: "/case-studies/dream-country-cottages/image22.jpg",
    heroImageAlt: "Dream Country Cottages aerial Muskoka cottage property",
    featuredMetric: {
      label: "Video Lead Campaign",
      value: "98 Leads @ $4.65 CPL",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Video Campaign Leads", value: "98 Leads", note: "Single 4-week video lead campaign" },
      { label: "Cost Per Lead", value: "$4.65", note: "Meta Lead Form campaign" },
      { label: "Campaign Reach", value: "126,129", note: "140,419 impressions on video lead ad" },
    ],
    problem:
      "A cottage development needed to get its latest project in front of prospective buyers and generate interest in homes being marketed outside the usual listing channels.",
    solution:
      "Step Up Marketing paired introductory carousel and video campaigns with lead-form advertising. The approach presented the Muskoka development to new audiences and provided a direct, frictionless route for interested prospects to enquire.",
    results:
      "The campaign delivered substantial exposure from introductory carousel creative and strong lead-form performance, including a video lead campaign generating 98 leads at a $4.65 cost per lead and 126,129 reach.",
    gallery: [
      {
        src: "/case-studies/dream-country-cottages/image21.png",
        alt: "Dream Country Cottages Meta Ads Manager campaign performance table",
        caption: "Meta Ads Manager — 98 leads at $4.65 CPL, plus 4,085+ landing page views from carousel campaigns",
        span: "full",
      },
      {
        src: "/case-studies/dream-country-cottages/image30.png",
        alt: "Dream Country Cottages Instagram Story & Reel ad creative",
        caption: "Vertical Video & Story Ad Creative — 'Just Listed in Muskoka, Ontario'",
        span: "half",
      },
      {
        src: "/case-studies/dream-country-cottages/image22.jpg",
        alt: "Dream Country Cottages Muskoka waterfront property",
        caption: "Featured Off-Market Muskoka Cottage Development",
        span: "half",
      },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "polyclinic-rehab-institute",
    number: "06",
    clientName: "Polyclinic Rehab Institute (PRI)",
    industry: "Healthcare",
    category: "Healthcare",
    services: ["Organic Social Media", "Content Strategy", "Creative System"],
    headline: "Making healthcare content useful, consistent and discoverable",
    summary:
      "Repositioned the clinic's Instagram around educational health topics, building sustainable reach and website traffic without relying on constant doctor shoots.",
    location: "Ontario, Canada",
    heroImage: "/case-studies/polyclinic-rehab-institute/image17.jpg",
    heroImageAlt: "Polyclinic Rehab Institute healthcare social media showcase",
    featuredMetric: {
      label: "Organic Reach",
      value: "170,000+ Reached",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Organic Reach", value: "170,000+", note: "People reached through organic content" },
      { label: "Engagement", value: "+85%", note: "Increase in social engagement" },
      { label: "Website Traffic", value: "+60%", note: "Growth in organic traffic from Instagram" },
    ],
    problem:
      "PRI had limited Instagram activity and no consistent content plan for building awareness, trust and professional credibility. Producing regular posts that depended on doctors being available for photo shoots was difficult to sustain.",
    solution:
      "Step Up Marketing repositioned the Instagram feed around educational content addressing familiar health questions and conditions. The updated creative system balanced information, practical health topics and brand consistency, giving the clinic a steady source of relevant content without requiring frequent new staff photo shoots.",
    results:
      "The organic social media transformation reached more than 170,000 people, drove an 85% increase in engagement, and delivered 60% growth in organic website traffic from Instagram.",
    gallery: [
      {
        src: "/case-studies/polyclinic-rehab-institute/image31.png",
        alt: "Polyclinic Rehab Institute results summary visual",
        caption: "Social Media Transformation Results — 170K+ reach, +85% engagement, +60% website traffic",
        span: "full",
      },
      {
        src: "/case-studies/polyclinic-rehab-institute/image35.png",
        alt: "Polyclinic Rehab Institute before and after Instagram grid",
        caption: "Before & After Instagram Grid Transformation",
        span: "full",
      },
      {
        src: "/case-studies/polyclinic-rehab-institute/image17.jpg",
        alt: "Polyclinic Rehab Institute educational post visual",
        caption: "Educational Healthcare Content System",
        span: "half",
      },
      {
        src: "/case-studies/polyclinic-rehab-institute/drive/pri-logo.png",
        alt: "Polyclinic Rehab Institute full before and after Instagram grid comparison",
        caption: "Full Before & After Instagram Grid Transformation",
        span: "full",
      },
      {
        src: "/case-studies/polyclinic-rehab-institute/drive/pri-visual.webp",
        alt: "Polyclinic Rehab Institute educational clinic visual",
        caption: "Patient-Friendly Healthcare Social Creative",
        span: "half",
      },
      {
        src: "/case-studies/polyclinic-rehab-institute/image1.jpg",
        alt: "Polyclinic Rehab Institute branded clinical post",
        caption: "Consistent Branded Clinic Messaging",
        span: "half",
      },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "hazel-nails-and-spa",
    number: "07",
    clientName: "Hazel Nails & Spa",
    industry: "Beauty & Wellness",
    category: "Beauty & Wellness",
    services: ["Social Media Management", "Creative Design", "Brand Identity"],
    headline: "Building a polished, consistent social identity for a beauty brand",
    summary:
      "Cohesive, appointment-driving branded social assets elevating the salon's visual presentation across Instagram and Facebook.",
    location: "Ontario, Canada",
    heroImage: "/case-studies/hazel-nails-and-spa/image8.jpg",
    heroImageAlt: "Hazel Nails & Spa branded social media visual",
    featuredMetric: {
      label: "Format",
      value: "Creative Showcase",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "Deliverable", value: "Visual System", note: "Cohesive salon feed & story assets" },
      { label: "Content Mix", value: "Services + Offers", note: "Appointment-driving creatives" },
      { label: "Industry", value: "Beauty & Spa", note: "Brand-first social positioning" },
    ],
    problem:
      "For a beauty service provider, visual presentation plays a major role in how customers discover the business and assess its services. Hazel Nails & Spa needed cohesive, branded content for its social channels.",
    solution:
      "Step Up Marketing created branded social media assets highlighting nail services, promotions, appointments and the overall salon experience. The creative direction established a polished, consistent visual identity across appointment-driving and service-focused posts.",
    results:
      "Delivered a complete, cohesive social media visual system that elevated the salon’s digital presentation and made it effortless to promote seasonal offers and bookable services.",
    isCreativeShowcase: true,
    gallery: [
      {
        src: "/case-studies/hazel-nails-and-spa/image8.jpg",
        alt: "Hazel Nails & Spa hero creative",
        caption: "Signature Salon Brand Visual",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image12.jpg",
        alt: "Hazel Nails & Spa service highlight",
        caption: "Service & Nail Art Showcase",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image28.jpg",
        alt: "Hazel Nails & Spa appointment creative",
        caption: "Appointment-Driving Promotional Post",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image27.jpg",
        alt: "Hazel Nails & Spa seasonal offer",
        caption: "Seasonal Beauty Offer",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image20.jpg",
        alt: "Hazel Nails & Spa salon experience post",
        caption: "Salon Experience & Atmosphere",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image29.jpg",
        alt: "Hazel Nails & Spa branded template",
        caption: "Consistent Typography & Colour Palette",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/image16.jpg",
        alt: "Hazel Nails & Spa social feed asset",
        caption: "Branded Service Highlight",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/drive/brenda.jpg",
        alt: "Hazel Nails & Spa branded post 1",
        caption: "Branded Salon Appointment Post",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/drive/brenda-2.jpg",
        alt: "Hazel Nails & Spa branded post 2",
        caption: "Seasonal Nail Care Highlight",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/drive/brenda-3.jpg",
        alt: "Hazel Nails & Spa branded post 3",
        caption: "Salon Promotional Creative",
        span: "half",
      },
      {
        src: "/case-studies/hazel-nails-and-spa/drive/brenda-4.jpg",
        alt: "Hazel Nails & Spa branded post 4",
        caption: "Consistent Brand Feed Design",
        span: "half",
      },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
  {
    slug: "real-estate-agent",
    number: "08",
    clientName: "Real Estate Agent",
    industry: "Real Estate",
    category: "Real Estate",
    services: ["Instagram Account Launch", "Content Strategy", "Personal Branding"],
    headline: "Reaching 25,000+ people in the first month on Instagram",
    summary:
      "Launched a repeatable, branded Instagram presence combining listings and local market insights to reach 25,000+ people in 30 days.",
    location: "Greater Toronto Area (GTA)",
    heroImage: "/case-studies/real-estate-agent/drive/take-on-estate.jpg",
    heroImageAlt: "Take on Estate Real Estate Agent Instagram grid launch",
    featuredMetric: {
      label: "First 30 Days",
      value: "25,000+ People Reached",
      accentColor: "text-[#0d9488]",
    },
    kpis: [
      { label: "First-Month Reach", value: "25,000+", note: "Reached in first 30 days on Instagram" },
      { label: "Launch Scope", value: "0 to Launch", note: "Full personal brand & content system" },
      { label: "Content Pillars", value: "Listings + Local", note: "Repeatable mix beyond just listings" },
    ],
    problem:
      "A real estate professional needed to establish a recognizable social media presence and begin building local awareness in a competitive market.",
    solution:
      "Step Up Marketing developed and launched an Instagram content presence combining property listings, local real estate information and recognizable brand visuals. The feed offered a repeatable mix of content rather than relying solely on individual listing promotions.",
    results:
      "The newly launched Instagram account reached more than 25,000 people within its first 30 days, establishing immediate local visibility and a consistent personal brand foundation.",
    gallery: [
      {
        src: "/case-studies/real-estate-agent/drive/take-on-estate.jpg",
        alt: "Take on Estate Instagram profile and reels grid",
        caption: "Take on Estate (@takeonestate) — Branded Instagram Launch Grid",
        span: "full",
      },
      {
        src: "/case-studies/real-estate-agent/image14.png",
        alt: "Real Estate Agent Instagram feed and 25,000+ reach metrics",
        caption: "First-Month Instagram Launch — 25,000+ people reached in 30 days",
        span: "full",
      },
      {
        src: "/case-studies/real-estate-agent/image24.jpg",
        alt: "Real Estate Agent branded Instagram post example",
        caption: "Branded Real Estate Content & Market Insights",
        span: "full",
      },
    ],
    ctaText: "Want a marketing strategy built around your business goals? Talk to Step Up Marketing.",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudyItem | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
