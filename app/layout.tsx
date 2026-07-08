import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Matt | Media Strategy & Digital Investment",
  description: "Results-driven media professional with 4+ years of agency experience managing multimillion-dollar omni-channel campaigns.",
  metadataBase: new URL("https://matt-rangel-portfolio.vercel.app"),
  
  // Open Graph
  openGraph: {
    title: "Matt | Media Strategy & Digital Investment",
    description: "Results-driven media professional with 4+ years of agency experience managing multimillion-dollar omni-channel campaigns.",
    url: "https://matt-rangel-portfolio.vercel.app",
    siteName: "Matt Portfolio",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Matt Portfolio - Media Strategy & Digital Investment",
      },
      {
        url: "/logo.png", // Added a secondary square image which platforms like WhatsApp sometimes prefer
        width: 512,
        height: 512,
        alt: "Matt Logo",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  
  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Matt | Media Strategy & Digital Investment",
    description: "Results-driven media professional with 4+ years of agency experience managing multimillion-dollar omni-channel campaigns.",
    images: ["/social-preview.png"],
  },
  
  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "mask-icon",
        url: "/logo.png",
      },
    ],
  },
  
  // Manifest
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="flex flex-col font-sans" suppressHydrationWarning>{children}</body>
    </html>
  );
}
