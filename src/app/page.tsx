import Hero from "@/components/hero";
import FeaturedProjects from "@/components/featured-projects";
import { projects } from "@/lib/data";
import AboutSummary from "@/components/about-summary";
import Skills from "@/components/skills";
import Timeline from "@/components/timeline";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-10 bg-background">
        <AboutSummary />
        <Timeline isPreview />
        <FeaturedProjects projects={projects.slice(0, 2)} />
        <Skills />
      </div>
    </>
  );
}
