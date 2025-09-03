
import {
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
import { Code, ShieldCheck, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    icon: <Code className="h-6 w-6" />,
    className: "from-blue-500/20 to-blue-500/5",
    skills: [
      { name: "C", icon: <IconC className="h-8 w-8" /> },
      { name: "C++", icon: <IconCpp className="h-8 w-8" /> },
      { name: "Python", icon: <IconPython className="h-8 w-8" /> },
      { name: "Bash", icon: <IconGnuBash className="h-8 w-8" /> },
    ],
  },
  {
    title: 'AI, DevOps & Platforms',
    icon: <Cpu className="h-6 w-6" />,
    className: "from-purple-500/20 to-purple-500/5",
    skills: [
      { name: "Docker", icon: <IconDocker className="h-8 w-8" /> },
      { name: "Git", icon: <IconGit className="h-8 w-8" /> },
    ],
  },
  {
    title: 'Hardware & Design',
    icon: <Cpu className="h-6 w-6" />,
    className: "from-red-500/20 to-red-500/5",
    skills: [
      { name: "Arduino", icon: <IconArduino className="h-8 w-8" /> },
      { name: "Raspberry Pi", icon: <IconRaspberryPi className="h-8 w-8" /> },
      { name: "GIMP", icon: <IconGimp className="h-8 w-8" /> },
      { name: "ESP32", icon: <Cpu className="h-8 w-8" /> },
    ],
  },
  {
    title: 'Cybersecurity & More',
    icon: <ShieldCheck className="h-6 w-6" />,
    className: "from-green-500/20 to-green-500/5",
    skills: [
      { name: "Burp Suite", icon: <ShieldCheck className="h-8 w-8" /> },
      { name: "Wireshark", icon: <ShieldCheck className="h-8 w-8" /> },
      { name: "Ghidra", icon: <ShieldCheck className="h-8 w-8" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            My Technical Toolbox
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of the primary languages, frameworks, and technologies I utilize to bring ideas to life.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={cn("rounded-2xl p-8 border bg-gradient-to-br border-white/10", category.className)}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold font-headline text-primary-foreground">
                  {category.title}
                </h3>
              </div>
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-6">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative flex flex-col items-center gap-3 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-primary/10 bg-primary/5 text-primary-foreground transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/10 group-hover:shadow-lg group-hover:shadow-primary/10">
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
