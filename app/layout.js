import "./globals.css";
import LenisProvider from "./components/LenisProvider";   // ← NEW import
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: "RelixCore - Premium brand for Creators & Agencies",
  description:
    "RelixCore is a full‑service creative and digital agency helping brands, businesses, creators, and agencies build impactful digital experiences through web development, graphic design, videography, social media management, branding, and professional creative training.",
  keywords:
    "video editing, color grading, motion graphics, post-production, B2B, cinematography",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <LenisProvider>{children}</LenisProvider>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
