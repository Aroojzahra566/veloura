import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Josefin_Sans,
  Montserrat,
  Playfair_Display,
} from "next/font/google";
import { Providers } from "./components/Providers";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const josefin = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veloura | Fine Jewelry",
  description:
    "Discover fine jewelry that celebrates life's most precious moments. Timeless beauty, handcrafted for eternity.",
  icons: {
    icon: [
      { url: "/slazzer-preview-5skte.svg", type: "image/svg+xml" },
      { url: "/images/veloura-logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/slazzer-preview-5skte.svg",
    apple: "/images/veloura-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} ${cormorant.variable} ${josefin.variable} h-full antialiased scroll-smooth`}
    >
      <body className="page-warm-bg min-h-full flex flex-col text-charcoal">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
