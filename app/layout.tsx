import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4B5AB2",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Electric Motorcycles & Mobility in Malawi | Luvion",
    template: "%s | Luvion",
  },
  description:
    "Discover Luvion, bringing 100% electric motorcycles, Kabaza management, and convenient Vroom rides to Lilongwe, Malawi.",
  applicationName: "Luvion",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_MW",
    url: "/",
    siteName: "Luvion",
    title: "Electric Motorcycles & Mobility in Malawi | Luvion",
    description:
      "Discover electric motorcycle ownership, Kabaza management, and Vroom rides in Lilongwe, Malawi.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Luvion electric mobility in Lilongwe, Malawi",
      },
      {
        url: "/images/taili-hero-hd.jpg",
        width: 1200,
        height: 630,
        alt: "Luvion Taili Electric Motorcycle in Lilongwe",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electric Motorcycles & Mobility in Malawi | Luvion",
    description:
      "Discover electric motorcycles, Kabaza management, and Vroom rides in Lilongwe, Malawi.",
    images: ["/opengraph-image", "/images/taili-hero-hd.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  category: "transportation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-ink selection:bg-primary/40 selection:text-ink"
      >
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
