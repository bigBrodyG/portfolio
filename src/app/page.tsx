import Hero from "@/components/hero";
import FeaturedProjects from "@/components/featured-projects";
import { projects } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProjects projects={projects.slice(0, 2)} />
    </>
  );
}
