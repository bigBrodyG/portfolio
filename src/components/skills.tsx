
import { Badge } from "@/components/ui/badge";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Genkit AI",
  "Firebase",
  "Tailwind CSS",
  "Node.js",
  "GraphQL",
  "Figma",
  "Solidity",
  "Web3.js",
  "Unity",
  "Rust",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-secondary">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            My Technical Toolbox
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of the primary languages, frameworks, and technologies I utilize to bring ideas to life.
          </p>
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="outline"
              className="px-6 py-3 text-lg font-medium border-primary/30 bg-primary/10 text-primary-foreground transition-all hover:bg-primary/20 hover:scale-105"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
