import type { Metadata } from "next";

import "./globals.css";
import localFont from "next/font/local";
import { Tracking } from "./components/Tracking";
import ConditionalLayout from "./components/ConditionalLayout";

// Webfonts served with the site so every visitor gets the same metrics
// (restored from the previous version of the site; confirm the licences).
const frizQuadrata = localFont({
  src: "./fonts/friz-quadrata/friz-quadrata-regular.woff2",
  display: "swap",
  variable: "--font-friz-quadrata",
});

const timesNewRoman = localFont({
  src: "./fonts/times-new-roman/times.ttf",
  display: "swap",
  variable: "--font-times-new-roman",
});

export const metadata: Metadata = {
  title: "The Morrell Firm",
  description: "The Morrell Law Firm Trial Lawyers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${timesNewRoman.variable} ${frizQuadrata.variable}`}>
        <ConditionalLayout>
          {children}
        </ConditionalLayout>

        {process.env.NEXT_PUBLIC_GA4_ID && (
          <Tracking.GA4 GA4_ID={process.env.NEXT_PUBLIC_GA4_ID} />
        )}
        {process.env.NEXT_PUBLIC_META_PIXEL_ID && (
          <Tracking.Meta
            META_PIXEL_ID={process.env.NEXT_PUBLIC_META_PIXEL_ID}
          />
        )}
        {/* {process.env.NEXT_PUBLIC_CALL_RAIL_SRC && (
          <Tracking.CallRail
            CALL_RAIL_SRC={process.env.NEXT_PUBLIC_CALL_RAIL_SRC}
          />
        )} */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
          <Tracking.ReCaptcha_V3 />
        )}
        <Tracking.VercelInsights />
        <Tracking.VercelAnalytics />
      </body>
    </html>
  );
}
