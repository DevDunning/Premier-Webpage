import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/Components/layout/Navbar";
import Footer from "@/app/Components/layout/Footer";
import AnalyticsConsent from "@/app/Components/AnalyticsConsent";
import { isMaintenanceMode, isPreviewBuild } from "@/lib/maintenance";
import { homeDescription, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  robots: isMaintenanceMode || isPreviewBuild ? { index: false, follow: false } : undefined,
  title: "Premier Furniture | McKenzie & Union City TN",
  description: homeDescription,
  openGraph: {
    title: "Premier Furniture",
    description: homeDescription,
    siteName: "Premier Furniture",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-white text-[#111827] antialiased">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-xl bg-gray-950 px-4 py-3 text-sm font-semibold text-white shadow-lg transition focus:translate-y-0"
        >
          Skip to main content
        </a>

        {isMaintenanceMode ? (
          <main id="main-content" className="flex min-h-screen items-center justify-center bg-white px-6">
            <div className="max-w-2xl text-center">
              <div className="mx-auto mb-8 h-1 w-24 rounded-full bg-red-600" />
              <h1 className="text-4xl font-bold tracking-tight text-black md:text-6xl">Website Temporarily Unavailable</h1>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">The Premier Furniture website is temporarily unavailable. Please check back soon.</p>
            </div>
          </main>
        ) : (
          <>
            <Navbar />
            {children}
            <Footer />
            <AnalyticsConsent />
          </>
        )}
      </body>
    </html>
  );
}
