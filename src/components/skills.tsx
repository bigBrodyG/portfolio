
import {
  IconReact,
  IconNextjs,
  IconTypescript,
  IconGenkit,
  IconFirebase,
  IconTailwind,
  IconNodejs,
  IconC,
  IconCpp,
  IconPython,
  IconDocker,
  IconGnuBash,
  IconGimp,
  IconArduino,
  IconRaspberryPi,
  IconGit,
} from "@/components/icons";
import { Code, ShieldCheck, PenTool, Cpu, ToyBrick } from "lucide-react";

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    skills: [
      { name: "C", icon: <IconC className="h-8 w-8" /> },
      { name: "C++", icon: <IconCpp className="h-8 w-8" /> },
      { name: "Python", icon: <IconPython className="h-8 w-8" /> },
      { name: "TypeScript", icon: <IconTypescript className="h-8 w-8" /> },
      { name: "Next.js", icon: <IconNextjs className="h-8 w-8" /> },
      { name: "React", icon: <IconReact className="h-8 w-8" /> },
      { name: "Node.js", icon: <IconNodejs className="h-8 w-8" /> },
      { name: "Bash", icon: <IconGnuBash className="h-8 w-8" /> },
      { name: "Tailwind CSS", icon: <IconTailwind className="h-8 w-8" /> },
    ],
  },
  {
    title: 'AI, DevOps & Platforms',
    skills: [
      { name: "Genkit AI", icon: <IconGenkit className="h-8 w-8" /> },
      { name: "Firebase", icon: <IconFirebase className="h-8 w-8" /> },
      { name: "Docker", icon: <IconDocker className="h-8 w-8" /> },
      { name: "Git", icon: <IconGit className="h-8 w-8" /> },
    ],
  },
  {
    title: 'Hardware & Design',
    skills: [
      { name: "Arduino", icon: <IconArduino className="h-8 w-8" /> },
      { name: "Raspberry Pi", icon: <IconRaspberryPi className="h-8 w-8" /> },
      { name: "GIMP", icon: <IconGimp className="h-8 w-8" /> },
      { name: "ESP32", icon: <Cpu className="h-8 w-8" /> },
    ],
  },
  {
    title: 'Cybersecurity & More',
    skills: [
      { name: "Burp Suite", icon: <ShieldCheck className="h-8 w-8" /> },
      { name: "Wireshark", icon: <ShieldCheck className="h-8 w-8" /> },
      { name: "Ghidra", icon: <ShieldCheck className="h-8 w-8" /> },
      { name: "Flask", icon: <ToyBrick className="h-8 w-8" /> },
    ],
  },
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
        <div className="mt-16 space-y-12">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-center font-headline text-2xl font-semibold tracking-tight text-primary-foreground mb-8">
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative flex flex-col items-center gap-2 text-center w-24"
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
          ))}
        </div>
      </div>
    </section>
  );
}
