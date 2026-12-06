import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { organizationSchema, SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500", "600"],
  display: "swap",
});

const title = "NorthFlow | Website, App & AI Development in Chandigarh";
const description =
  "NorthFlow designs, builds and runs websites, custom web and mobile apps and AI chatbots for individuals and companies in Chandigarh, Mohali, Panchkula and across India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | NorthFlow" },
  description,
  keywords: [
    "website developer Chandigarh",
    "app development company Mohali",
    "AI chatbot development India",
    "web development Panchkula",
    "local SEO Chandigarh",
    "WhatsApp chatbot",
    "custom CRM development",
    "hire dedicated developer India",
  ],
  authors: [{ name: "NorthFlow", url: SITE_URL }],
  creator: "NorthFlow",
  publisher: "NorthFlow",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: { title, description, type: "website", locale: "en_IN", url: SITE_URL, siteName: "NorthFlow" },
  twitter: { card: "summary_large_image", title, description },
  category: "technology",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "NorthFlow",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#org` },
};

const structuredDataArray = [organizationSchema, websiteSchema];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${cormorantGaramond.variable} scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        {structuredDataArray.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="min-h-screen bg-background text-foreground selection:bg-brand/20 selection:text-brand">
        <ThemeProvider>
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
