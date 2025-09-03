import Hero from "@/components/hero";
import FeaturedProjects from "@/components/featured-projects";
import { projects } from "@/lib/data.tsx";
import AboutSummary from "@/components/about-summary";
import Skills from "@/components/skills";
import Timeline from "@/components/timeline";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <Timeline />
      <FeaturedProjects projects={projects.slice(0, 2)} />
      <Skills />
    </>
  );
}
