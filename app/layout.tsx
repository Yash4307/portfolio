import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { personal } from "@/lib/personal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: `${personal.name} — ${personal.role}`,
  description: personal.bio,
  authors: [{ name: personal.name }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">{children}</main>
    <Footer />
    <Analytics />
  </body></html>;
}
