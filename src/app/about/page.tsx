import type { Metadata } from "next";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Promise from "@/components/sections/Promise";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToTop from "@/components/ui/ScrollToTop";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.thea21.in";

export const metadata: Metadata = {
  title: "About TheA21 Technologies | Digital Design & Engineering Studio",
  description:
    "Discover the craft, engineering philosophy, and performance principles behind TheA21 Technologies — Indore's modern web design and engineering studio.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: "About TheA21 Technologies | Digital Design & Engineering Studio",
    description:
      "Discover the craft, engineering philosophy, and performance principles behind TheA21 Technologies — Indore's modern web design and engineering studio.",
    url: `${siteUrl}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
    ],
  };

  return (
    <SmoothScroll>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="relative pt-24">
        <About />
        <WhyUs />
        <Promise />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
