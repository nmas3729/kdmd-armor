import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kdmdarmor.online-web.co.za"),
  title: {
    default: "KDMD ARMOR | Private Security in Randfontein",
    template: "%s | KDMD ARMOR",
  },
  description:
    "PSIRA-registered private security services for businesses, estates, schools and farms across Randfontein and the West Rand.",
  icons: { icon: "/images/kdmd-shield.png" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "KDMD ARMOR",
    title: "KDMD ARMOR | Private Security in Randfontein",
    description:
      "Professional private security protecting businesses, residential estates, farms and institutions across the West Rand.",
    images: [{ url: "/images/kdmd-fleet.png", width: 1536, height: 1024, alt: "KDMD ARMOR branded patrol vehicle" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "KDMD ARMOR | Private Security in Randfontein",
    description:
      "PSIRA-registered private security for businesses, estates, schools and farms across the West Rand.",
    images: ["/images/kdmd-fleet.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#040A18",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        <MotionConfig reducedMotion="user">
          <a className="skip-link focus-ring" href="#main-content">Skip to content</a>
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}
