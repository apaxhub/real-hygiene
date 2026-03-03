import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StickyCTA } from '@/components/layout/StickyCTA';

export const metadata: Metadata = {
  title: 'Real Hygiene Pvt. Ltd. | Premium Medical Hygiene & Orthopedic Supplies',
  description:
    'Real Hygiene Pvt. Ltd. — ISO & CE certified Indian medical hygiene exporter from Mahesana, Gujarat. Bulk orthopedic bandages, clinical dressings exported to 11+ countries.',
  keywords: [
    'Indian medical exporter',
    'orthopedic bandages India',
    'bulk medical supplier India',
    'CE certified medical exporter',
    'cotton crepe bandage Gujarat',
    'elastic adhesive bandage exporter India',
    'surgical gauze exporter India',
    'GMP certified exporter',
    'medical supplies India',
    'Gujarat hygiene export company',
  ],
  openGraph: {
    title: 'Real Hygiene Pvt. Ltd. | Premium Medical Hygiene & Orthopedic Supplies',
    description: 'ISO & CE certified Indian medical hygiene exporter from Mahesana, Gujarat.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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
