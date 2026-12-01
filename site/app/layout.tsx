import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://www.sanatansewatrust.org";
const trustName = "श्री हरि कृपा सनातन सेवा ट्रस्ट";
const acharyaName = "आचार्य डॉ. इन्दु प्रकाश जी महाराज";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${trustName} | धर्म, भक्ति और सेवा`,
  description:
    "श्री हरि कृपा सनातन सेवा ट्रस्ट — धर्म, भक्ति, ज्ञान, योग एवं सनातन संस्कृति की सेवा में समर्पित।",
  applicationName: trustName,
  keywords: [
    "श्री हरि कृपा सनातन सेवा ट्रस्ट",
    "श्रीमद्भागवत कथा",
    "श्रीरामकथा",
    "वैदिक यज्ञ",
    "योग-साधना",
    "सनातन सेवा",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: `${trustName} | Shree Hari Kripa Sanatan Seva Trust`,
    description: "धर्म, भक्ति, ज्ञान, योग एवं सनातन संस्कृति की सेवा में समर्पित।",
    type: "website",
    locale: "hi_IN",
    siteName: trustName,
    url: siteUrl,
    images: [
      {
        url: "/images/temple-sunrise.webp",
        alt: "सूर्योदय के समय मंदिर | A temple at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${trustName} | Shree Hari Kripa Sanatan Seva Trust`,
    description: "धर्म, भक्ति, ज्ञान, योग एवं सनातन संस्कृति की सेवा में समर्पित।",
    images: ["/images/temple-sunrise.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: trustName,
      alternateName: "Shree Hari Kripa Sanatan Seva Trust",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/trust-emblem.png`,
      },
      description:
        "धर्म, भक्ति, ज्ञान, योग एवं सनातन संस्कृति की सेवा में समर्पित।",
      knowsAbout: ["सनातन संस्कृति", "श्रीमद्भागवत कथा", "वैदिक यज्ञ", "योग-साधना"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: trustName,
      alternateName: "Shree Hari Kripa Sanatan Seva Trust",
      inLanguage: "hi-IN",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#acharya`,
      name: acharyaName,
      alternateName: "Acharya Dr. Indu Prakash Ji Maharaj",
      url: siteUrl,
      image: `${siteUrl}/images/acharya-portrait.webp`,
      jobTitle: "आध्यात्मिक मार्गदर्शक",
      description:
        "कथा, योग-साधना, दर्शन एवं आध्यात्मिक शिक्षा के क्षेत्र में सेवा और अध्यापन से जुड़े आचार्य।",
      affiliation: { "@id": `${siteUrl}/#organization` },
      knowsAbout: ["श्रीमद्भागवत कथा", "श्रीरामकथा", "योग", "भारतीय दर्शन"],
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5a201c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
