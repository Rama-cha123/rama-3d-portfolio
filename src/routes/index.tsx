import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { Contact } from "@/components/portfolio/Contact";
import { Credentials } from "@/components/portfolio/Credentials";
import { DataAnalyticsLab } from "@/components/portfolio/DataAnalyticsLab";
import { Experience } from "@/components/portfolio/Experience";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { MediaModalProvider } from "@/components/portfolio/MediaModal";
import { Nav } from "@/components/portfolio/Nav";
import { Projects } from "@/components/portfolio/Projects";
import { Showreel } from "@/components/portfolio/Showreel";
import { SkillsSection } from "@/components/portfolio/SkillsSection";

const title = "B. Rama Chandra — Data Analytics & AI/ML Engineer Portfolio";
const description =
  "Turning Data into Insights. Building Intelligent Systems. Portfolio of B. Rama Chandra featuring an interactive Data Analytics Lab, SQL Playground, AI/ML engineering projects, certifications, and creative AI studio.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <MediaModalProvider>
      <div className="relative">
        <Nav />
        <main id="main-content">
          <Hero />
          <Marquee />
          <About />
          <DataAnalyticsLab />
          <CaseStudies />
          <Projects />
          <Experience />
          <SkillsSection />
          <Credentials />
          <Showreel />
          <Contact />
        </main>
      </div>
    </MediaModalProvider>
  );
}
