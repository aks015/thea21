import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import ScrollToTop from "@/components/ui/ScrollToTop";
import WhatsAppFab from "@/components/ui/WhatsAppFab";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import CTABanner from "@/components/sections/CTABanner";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Promise from "@/components/sections/Promise";
import Packages from "@/components/sections/Packages";
import ProjectEstimator from "@/components/sections/ProjectEstimator";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <ScrollToTop />
      <WhatsAppFab />
      <Navbar />
      <main className="relative overflow-x-clip">
        <Hero />
        <TechStack compact />
        <About />
        <div className="section-divider bg-surface/35">
          <Services />
        </div>
        <div className="section-divider">
          <Work limit={4} />
        </div>
        <CTABanner />
        <div className="section-divider bg-surface/35">
          <Process />
        </div>
        <div className="section-divider">
          <WhyUs />
        </div>
        <div className="section-divider bg-surface/35">
          <Promise />
        </div>
        <div className="section-divider">
          <Packages />
        </div>
        <div className="section-divider bg-surface/35">
          <ProjectEstimator />
        </div>
        <div className="section-divider">
          <Testimonials />
        </div>
        <div className="section-divider bg-surface/35">
          <FAQ />
        </div>
        <div className="section-divider">
          <Contact />
        </div>
      </main>
      <Footer />
    </SmoothScroll>
  );
}
