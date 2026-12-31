import type { Metadata } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { AuthProvider } from "@/components/auth-provider";
import { TrialBanner } from "@/components/trial-banner";
import "./globals.css";
import "./marketing.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DoppelPod — Your AI Twin Runs Social 24/7",
  description:
    "Clone your voice and draft posts in your style. Twin posts come back in seconds. Talking videos take 15–60 minutes — we email you when one is ready.",
  metadataBase: new URL("https://www.doppelpod.io"),
  openGraph: {
    title: "DoppelPod — Your AI Twin Runs Social 24/7",
    description:
      "Clone your voice and draft posts in your style. Twin posts come back in seconds. Talking videos take 15–60 minutes — we email you when one is ready.",
    url: "https://www.doppelpod.io",
    siteName: "DoppelPod",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "DoppelPod — Your AI Twin Runs Social 24/7",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DoppelPod — Your AI Twin Runs Social 24/7",
    description:
      "Clone your voice and draft posts in your style. Twin posts come back in seconds. Talking videos take 15–60 minutes — we email you when one is ready.",
    images: ["/og-image.svg"],
  },
  keywords: [
    "AI twin",
    "social media automation",
    "voice cloning",
    "AI content creator",
    "autopilot social media",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${montserrat.variable} ${geistMono.variable} antialiased font-sans`}
      >
        <AuthProvider>
          <TrialBanner />
          {children}
        </AuthProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: "DoppelPod",
                  url: "https://www.doppelpod.io",
                  email: "human@hapawire.com",
                  parentOrganization: { "@type": "Organization", name: "TJA Enterprises LLC dba HapaWire" },
                },
                {
                  "@type": "SoftwareApplication",
                  name: "DoppelPod",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web",
                  url: "https://www.doppelpod.io",
                  description:
                    "Clone your voice and draft posts in your style. Twin posts come back in seconds. Talking videos take 15–60 minutes.",
                  offers: [
                    { "@type": "Offer", name: "Trial", price: "0", priceCurrency: "USD" },
                    { "@type": "Offer", name: "Pro", price: "29", priceCurrency: "USD" },
                    { "@type": "Offer", name: "Elite", price: "69", priceCurrency: "USD" },
                  ],
                },
              ],
            }),
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
