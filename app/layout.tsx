import "@/styles/globals.css";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import type React from "react"; // Added import for React

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableSystemTheme
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

import "./globals.css";

// export const metadata = {
//   generator: "v0.dev",
// };

// Metadata for SEO
export const metadata = {
  // Basic metadata
  title: {
    default: "FastGuzo | Travel Agency",
    template: "%s | FastGuzo",
  },
  description:
    "FastGuzo - Fast, reliable travel bookings. Discover destinations, compare deals, and book trips in minutes.",
  generator: "Next.js 15",

  icons: [
    {
      rel: "icon",
      url: "/logoFastGuzo.jpg",
    },
    {
      rel: "apple-touch-icon",
      url: "/apple-touch-icon.png",
    },
    {
      rel: "manifest",
      url: "/site.webmanifest",
    },
  ],

  applicationName: "FastGuzo",
  keywords: [
    "FastGuzo",
    "travel",
    "flights",
    "hotels",
    "bookings",
    "tours",
    "vacations",
    "travel deals",
    "travel agency",
    "travel planner",
    "holiday",
    "destinations",
    "travel packages",
  ],
  authors: [{ name: "FastGuzo", url: "https://fastguzo.example/" }],
  creator: "FastGuzo",
  publisher: "FastGuzo",

  // Open Graph metadata (for social media sharing)
  openGraph: {
  title: "FastGuzo — Fast Travel Bookings",
    description:
      "Discover destinations and book fast, affordable trips with FastGuzo.",
  url: "https://fastguzo.example/",
  siteName: "FastGuzo",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
  alt: "FastGuzo — Explore Destinations",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "FastGuzo | Travel",
    description:
      "FastGuzo — book flights, hotels and holiday packages quickly.",
    creator: "@FastGuzo",
    images: [
      "/og-image.jpg",
    ],
  },

  // Additional SEO enhancements
  robots: {
    index: true, // Allow search engines to index
    follow: true, // Allow search engines to follow links
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
  canonical: "https://fastguzo.example/",
  },
};
