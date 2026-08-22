import type { Metadata } from "next";
import { Work_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const displaySerif = Cormorant_Garamond({
  variable: "--font-display-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "New Diganto | Luxury Real Estate & Property Advisory in Bangladesh",
  description:
    "New Diganto (নতুন দিগন্ত) - Premier luxury penthouses, lakeview apartments, land plots, and commercial spaces with verified legal titles across Dhaka.",
  openGraph: {
    title: "New Diganto | Luxury Real Estate & Property Advisory in Bangladesh",
    description:
      "Premium penthouses, luxury apartments, and strategic land investments with 100% legal verification across Dhaka.",
    type: "website",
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
      className={`${workSans.variable} ${displaySerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
