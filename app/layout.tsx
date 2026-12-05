import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const title = "Dzmitry Ashkinadze | AI & Data Delivery in Life Sciences";
const description =
  "Senior Data Science Consultant at BASE Life Science, leading AI and data engineering delivery for clinical trial operations. Based in Basel, Switzerland.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Dzmitry Ashkinadze" }],
  alternates: { canonical: "https://ashkinadze.org" },
  openGraph: {
    type: "website",
    url: "https://ashkinadze.org",
    title,
    description,
    siteName: "Dzmitry Ashkinadze Portfolio",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}