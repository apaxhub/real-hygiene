import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCTA } from "@/components/layout/StickyCTA";

export const metadata: Metadata = {
  title: "Real Hygiene Pvt. Ltd. | Sterile Medical Bandages & Orthopedic Supplies Manufacturer",
  description:
    "Real Hygiene Pvt. Ltd., based in Mehsana Gujarat, manufactures and exports clinical bandages, sterile dressings and orthopedic supports to global healthcare buyers.",
  keywords: [
    "sterile medical supplies exporter India",
    "orthopedic bandage manufacturer Gujarat",
    "hospital dressing export supplier",
    "elastic adhesive bandage export",
    "plaster of paris bandages India",
    "surgical dressings supplier",
    "medical consumables manufacturer",
    "Real Hygiene Pvt. Ltd.",
    "bulk medical supplies Gujarat",
  ],
  openGraph: {
    title: "Real Hygiene Pvt. Ltd. | Sterile Medical Bandages & Orthopedic Supplies",
    description: "Manufactures and exports clinical bandages, sterile dressings and orthopedic supports to global healthcare buyers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased font-ibm bg-bg text-fg">
        <Navbar />
        {children}
        <Footer />
        <StickyCTA />
      </body>
    </html>
  );
}
