
'use client';

import {
  IconC,
  IconCpp,
  IconJava,
  IconJavascript,
  IconHtml5,
  IconCss3,
  IconPython,
  IconDocker,
  IconGnuBash,
  IconGimp,
  IconArduino,
  IconRaspberryPi,
  IconGit,
  IconGithub,
} from "@/components/icons";
import { Code, ShieldCheck, Cpu, BrainCircuit, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";


function SkillCategory({ category, index }: { category: (typeof skillCategories)[number], index: number }) {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <div
      ref={ref}
      className={cn("rounded-2xl p-8 border bg-card/50 backdrop-blur-lg border-white/10 transition-all duration-500", 
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}
      style={{ transitionDelay: `${index * 150}ms` }}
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
  )
}

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    icon: <Code className="h-6 w-6" />,
    skills: [
      { name: "C", icon: <IconC className="h-10 w-10" /> },
      { name: "C++", icon: <IconCpp className="h-10 w-10" /> },
      { name: "Java", icon: <IconJava className="h-10 w-10" /> },
      { name: "Python", icon: <IconPython className="h-10 w-10" /> },
      { name: "JavaScript", icon: <IconJavascript className="h-10 w-10" /> },
      { name: "HTML5", icon: <IconHtml5 className="h-10 w-10" /> },
      { name: "CSS3", icon: <IconCss3 className="h-10 w-10" /> },
      { name: "Bash", icon: <IconGnuBash className="h-10 w-10" /> },
    ],
  },
  {
    title: 'AI, DevOps & Platforms',
    icon: <Cpu className="h-6 w-6" />,
    skills: [
      { name: "AI", icon: <BrainCircuit className="h-10 w-10" /> },
      { name: "Docker", icon: <IconDocker className="h-10 w-10" /> },
      { name: "Git", icon: <IconGit className="h-10 w-10" /> },
      { name: "GitHub", icon: <IconGithub className="h-10 w-10" /> },
      { name: "Domain Management", icon: <Globe className="h-10 w-10" /> },
    ],
  },
  {
    title: 'Hardware & Design',
    icon: <Cpu className="h-6 w-6" />,
    skills: [
      { name: "Arduino", icon: <IconArduino className="h-10 w-10" /> },
      { name: "Raspberry Pi", icon: <IconRaspberryPi className="h-10 w-10" /> },
      { name: "GIMP", icon: <IconGimp className="h-10 w-10" /> },
      { name: "ESP32", icon: <Cpu className="h-10 w-10" /> },
    ],
  },
  {
    title: 'Cybersecurity & More',
    icon: <ShieldCheck className="h-6 w-6" />,
    skills: [
      { name: "Burp Suite", icon: <ShieldCheck className="h-10 w-10" /> },
      { name: "Wireshark", icon: <ShieldCheck className="h-10 w-10" /> },
      { name: "Ghidra", icon: <ShieldCheck className="h-10 w-10" /> },
      { name: "Pwntools", icon: <Code className="h-10 w-10" /> },
    ],
  },
];

export default function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <section id="skills" className="py-24 sm:py-32 bg-transparent">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn("text-center transition-all duration-500", isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            My Technical Toolbox
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of the primary languages, frameworks, and technologies I utilize to bring ideas to life.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <SkillCategory key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
