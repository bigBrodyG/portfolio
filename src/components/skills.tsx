
import {
  IconReact,
  IconNextjs,
  IconTypescript,
  IconGenkit,
  IconFirebase,
  IconTailwind,
  IconNodejs,
  IconGraphql,
  IconFigma,
  IconSolidity,
  IconWeb3,
  IconUnity,
  IconRust,
} from "@/components/icons";

const skills = [
  { name: "React", icon: <IconReact className="h-8 w-8" /> },
  { name: "Next.js", icon: <IconNextjs className="h-8 w-8" /> },
  { name: "TypeScript", icon: <IconTypescript className="h-8 w-8" /> },
  { name: "Genkit AI", icon: <IconGenkit className="h-8 w-8" /> },
  { name: "Firebase", icon: <IconFirebase className="h-8 w-8" /> },
  { name: "Tailwind CSS", icon: <IconTailwind className="h-8 w-8" /> },
  { name: "Node.js", icon: <IconNodejs className="h-8 w-8" /> },
  { name: "GraphQL", icon: <IconGraphql className="h-8 w-8" /> },
  { name: "Figma", icon: <IconFigma className="h-8 w-8" /> },
  { name: "Solidity", icon: <IconSolidity className="h-8 w-8" /> },
  { name: "Web3.js", icon: <IconWeb3 className="h-8 w-8" /> },
  { name: "Unity", icon: <IconUnity className="h-8 w-8" /> },
  { name: "Rust", icon: <IconRust className="h-8 w-8" /> },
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
        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group relative flex flex-col items-center gap-2 text-center"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-primary/20 bg-primary/10 text-primary-foreground transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/20 group-hover:shadow-lg group-hover:shadow-primary/10">
                {skill.icon}
              </div>
              <p className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-primary-foreground">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
