import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { OrderProvider } from "@/context/OrderContext";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// Absolute base for resolving Open Graph / Twitter image URLs. Uses the
// Vercel-provided production domain in prod, falls back to localhost in dev.
// Set NEXT_PUBLIC_SITE_URL to override (e.g. once a custom domain is added).
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NAYA — Personal Care & Beauty",
    template: "%s — NAYA",
  },
  description:
    "NAYA is a local personal-care brand for everyone. Skincare, hair care, body care, fragrance, and everyday grooming essentials — order directly on WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* OrderProvider is the app-wide client boundary for Order state.
            Header/main/Footer are passed as children, so Server Components
            below still render on the server. */}
        <OrderProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </OrderProvider>
      </body>
    </html>
  );
}
