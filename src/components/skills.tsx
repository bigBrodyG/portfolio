'use client';

import {
  IconArduino,
  IconBash,
  IconC,
  IconCplusplus,
  IconCss3,
  IconDocker,
  IconGimp,
  IconGit,
  IconGithub,
  IconHtml5,
  IconJava,
  IconJavascript,
  IconPython,
  IconRaspberrypi,
} from '@/components/icons';
import { FadeIn, StaggerOnView } from '@/components/motion/scroll-reveal';
import { SectionHeading } from '@/components/section-heading';
import {
  BrainCircuit,
  Code,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages & frameworks',
    tagline: 'Combining low-level efficiency with expressive, modern tooling.',
    icon: <Code className="h-5 w-5 text-primary" />,
    skills: [
      { name: 'C', icon: <IconC /> },
      { name: 'C++', icon: <IconCplusplus /> },
      { name: 'Java', icon: <IconJava /> },
      { name: 'Python', icon: <IconPython /> },
      { name: 'JavaScript', icon: <IconJavascript /> },
      { name: 'HTML5', icon: <IconHtml5 /> },
      { name: 'CSS3', icon: <IconCss3 /> },
      { name: 'Bash', icon: <IconBash /> },
    ],
  },
  {
    title: 'AI, DevOps & platforms',
    tagline: 'Deploying intelligent, scalable systems that stay observable.',
    icon: <Cpu className="h-5 w-5 text-primary" />,
    skills: [
      { name: 'AI & automation', icon: <BrainCircuit className="h-8 w-8" /> },
      { name: 'Docker', icon: <IconDocker /> },
      { name: 'Git', icon: <IconGit /> },
      { name: 'GitHub', icon: <IconGithub className="text-white" /> },
      { name: 'Domain management', icon: <Sparkles className="h-8 w-8" /> },
    ],
  },
  {
    title: 'Hardware & creative tech',
    tagline: 'Rapid prototyping through electronics, fabrication, and design.',
    icon: <Sparkles className="h-5 w-5 text-primary" />,
    skills: [
      { name: 'Arduino', icon: <IconArduino /> },
      { name: 'Raspberry Pi', icon: <IconRaspberrypi /> },
      { name: 'ESP32', icon: <Cpu className="h-8 w-8" /> },
      { name: 'GIMP', icon: <IconGimp /> },
    ],
  },
  {
    title: 'Cybersecurity toolkit',
    tagline: 'Offense-informed defence, sharpened through national finals.',
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
    skills: [
      { name: 'Burp Suite', icon: <ShieldCheck className="h-8 w-8" /> },
      { name: 'Wireshark', icon: <ShieldCheck className="h-8 w-8" /> },
      { name: 'Ghidra', icon: <ShieldCheck className="h-8 w-8" /> },
      { name: 'Pwntools', icon: <Code className="h-8 w-8" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 sm:py-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Toolbox"
          title="A spectrum of skills shaped by curiosity."
          description="From circuitry to creative coding, every tool helps translate ideas into experiences that feel alive."
        />

        <StaggerOnView className="mt-16 grid gap-8 lg:grid-cols-2">
          {skillCategories.map((category, index) => (
            <FadeIn
              key={category.title}
              delay={0.05 * index}
              className="border-glow flex flex-col gap-6 rounded-[2rem] border border-border/60 bg-card/80 p-8 shadow-soft backdrop-blur-xl"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-foreground">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground/85">
                      {category.tagline}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-border/60 bg-primary/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-primary/80">
                  {category.skills.length} skills
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card/80 p-4 transition duration-300 hover:border-primary/40 hover:bg-primary/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-card/80 text-primary">
                      {skill.icon}
                    </div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary-foreground">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          ))}
        </StaggerOnView>
      </div>
    </section>
  );
}
