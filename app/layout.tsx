import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Ceylon Dreams | Discover Sri Lanka from Canada",
  description: "Plan your dream journey to Sri Lanka. Explore stunning beaches, ancient temples, lush tea plantations, and vibrant wildlife. Expert travel guides for Canadian visitors.",
  keywords: "Sri Lanka travel, Ceylon tourism, visit Sri Lanka from Canada, Sri Lanka vacation packages, Sigiriya, Ella, Galle, Kandy",
  openGraph: {
    title: "Ceylon Dreams | Discover Sri Lanka from Canada",
    description: "Plan your dream journey to Sri Lanka — the Pearl of the Indian Ocean.",
    type: "website",
    locale: "en_CA",
    siteName: "Ceylon Dreams",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0D1B2A" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
