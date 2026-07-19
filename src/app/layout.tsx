import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FloatingSocialBar } from "@/components/shared/floating-social-bar";
import { absoluteUrl, siteProfile, siteUrl } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteProfile.title,
    template: `%s | ${siteProfile.name}`,
  },
  description: siteProfile.description,
  keywords: siteProfile.keywords,
  authors: [{ name: siteProfile.name, url: siteUrl }],
  creator: siteProfile.name,
  publisher: siteProfile.name,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  category: "portfolio",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: siteProfile.title,
    description: siteProfile.description,
    url: absoluteUrl("/"),
    siteName: siteProfile.name,
    locale: "id_ID",
    type: "profile",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "Neo-brutal portfolio Raka Nandhi Rizaldi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteProfile.title,
    description: siteProfile.description,
    images: [absoluteUrl("/opengraph-image")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider>
          <CustomCursor />
          <FloatingSocialBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
