import { Outfit } from "next/font/google";
import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";
import "./storefront.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const wordmark = Outfit({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-wordmark",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.corebed.com"),
  title: {
    default: "CoreBed | Bedding, Pillows & Sleep Guides",
    template: "%s | CoreBed",
  },
  description:
    "Explore bedding and pillows, compare fabrics and find practical guidance for a more comfortable bed.",
  icons: { icon: "/moon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={wordmark.variable}>
        <SmoothScroll />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
