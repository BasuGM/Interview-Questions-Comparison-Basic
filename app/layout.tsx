import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figtree, Space_Grotesk } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-saans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frontend Interview Evolution",
  description:
    "Directional analysis of how frontend interview expectations shift from 6+ to 8+ years in the Indian product and GCC market.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
