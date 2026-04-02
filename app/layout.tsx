import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AI Elite Agency — Websites, Chatbots & Automation",
    template: "%s | AI Elite Agency",
  },
  description:
    "Affordable AI-powered services for small businesses: professional website building, AI chatbot integration, and automated lead generation.",
  keywords: ["AI agency", "website building", "AI chatbot", "lead generation", "automation"],
  openGraph: {
    title: "AI Elite Agency",
    description: "Affordable AI-powered websites, chatbots, and lead generation.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${manrope.variable} h-full`} suppressHydrationWarning>
        <head>
          {/* Satoshi — display font (same as robolabs.so) */}
          <link rel="preconnect" href="https://api.fontshare.com" />
          <link
            href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700&display=swap"
            rel="stylesheet"
          />
        </head>
        <body className="min-h-full flex flex-col antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </ClerkProvider>
  );
}
