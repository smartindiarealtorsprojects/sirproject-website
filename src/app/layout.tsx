import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IntroSequence } from "@/components/animations/IntroSequence";
import { EnquiryProvider } from "@/components/forms/EnquiryProvider";
import { Footer } from "@/components/layout/Footer";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { Navbar } from "@/components/navigation/Navbar";
import { introGateScript } from "@/lib/intro";
import "@/styles/globals.css";

// Fonts are self-hosted (src/fonts, OFL licence) so builds never depend on Google Fonts.
const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../fonts/playfair-display-latin-wght-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "serif"],
});
const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "Smart India Realtors — Plots, Farmhouses, Villas & Apartments in Hyderabad",
    template: "%s · Smart India Realtors",
  },
  description: "Hyderabad property consultancy. Explore thoughtfully selected plots, farmhouses, villas and apartments, with guided site visits and end-to-end support.",
  icons: { icon: "/brand/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#262e21",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-amber focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <EnquiryProvider>
          <SiteChrome>
            <IntroSequence />
            <Navbar />
          </SiteChrome>
          <main id="main">{children}</main>
          <SiteChrome>
            <Footer />
          </SiteChrome>
        </EnquiryProvider>
      </body>
    </html>
  );
}
