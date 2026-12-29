

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, DM_Sans } from "next/font/google";
import "@/styles/globals.css";
import { siteMetadata, generateStructuredData } from "@/lib/metadata";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileAppNav from "@/components/MobileAppNav";
import { CmsProvider } from "@/components/CmsContext";
import { getCmsData } from "@/lib/cmsStore";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: "Step Up Marketing | Supporting Businesses Ready to Scale with Marketing",
    template: "%s | Step Up Marketing",
  },
  description:
    "Boutique digital marketing agency in Mississauga & GTA supporting growing businesses with practical marketing strategies, creative solutions, and hands-on execution.",
  keywords: [
    "Digital Marketing Agency Mississauga",
    "Boutique Marketing Agency GTA",
    "Marketing Strategy Toronto",
    "Website Design Mississauga",
    "Google Ads Management GTA",
    "Social Media Marketing Ontario",
    "Local SEO Mississauga",
    "Garvita Uppal",
  ],
  authors: [{ name: "Step Up Marketing" }],
  creator: "Step Up Marketing",
  publisher: "Step Up Marketing",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteMetadata.siteUrl,
    title: "Step Up Marketing | Supporting Businesses Ready to Scale",
    description:
      "Boutique digital marketing agency in Mississauga & GTA supporting small and medium-sized businesses with practical strategies and hands-on execution.",
    siteName: siteMetadata.brandName,
    images: [
      {
        url: "/founder.png",
        width: 1200,
        height: 630,
        alt: "Step Up Marketing - Founded by Garvita Uppal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Step Up Marketing | Supporting Businesses Ready to Scale",
    description:
      "Boutique digital marketing agency in Mississauga & GTA supporting small and medium-sized businesses with practical strategies and hands-on execution.",
    images: ["/founder.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = generateStructuredData();
  const cms = await getCmsData();
  const gscCode = (cms.settings.googleSiteVerification || "").trim();
  const ga4Id = (cms.settings.ga4MeasurementId || "").replace(/[^a-zA-Z0-9-]/g, "");
  const gtmId = (cms.settings.gtmContainerId || "").replace(/[^a-zA-Z0-9-]/g, "");
  const fbPixelId = (cms.settings.facebookPixelId || "").replace(/[^0-9]/g, "");

  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        {gscCode && (
          <meta name="google-site-verification" content={gscCode} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased text-on-surface bg-surface selection:bg-teal-100 selection:text-teal-900 min-h-screen flex flex-col justify-between overflow-x-hidden">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {fbPixelId && (
          <noscript>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              alt=""
              src={`https://www.facebook.com/tr?id=${fbPixelId}&ev=PageView&noscript=1`}
            />
          </noscript>
        )}

        {gtmId && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}

        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics-4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ga4Id}');`}
            </Script>
          </>
        )}

        {fbPixelId && (
          <Script id="facebook-meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${fbPixelId}');
fbq('track', 'PageView');`}
          </Script>
        )}

        <CmsProvider settings={cms.settings}>
          {children}
          <WhatsAppButton />
          <MobileAppNav />
        </CmsProvider>
      </body>
    </html>
  );
}
