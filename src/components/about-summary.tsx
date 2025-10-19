'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FadeIn, StaggerOnView } from '@/components/motion/scroll-reveal';
import { Button } from '@/components/ui/button';
import { ArrowRight, Beaker, CircuitBoard, ShieldCheck } from 'lucide-react';

const highlightCards = [
  {
    title: 'Experiment first mentality',
    description:
      'Arduino, ESP32, and microcontroller prototypes built to validate concepts quickly and iterate in public.',
    icon: <CircuitBoard className="h-5 w-5 text-primary" />,
  },
  {
    title: 'Security woven into stories',
    description:
      'National training with CyberChallenge.IT and Olicyber finals sharpened the way I design defensive experiences.',
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
  },
  {
    title: 'Curiosity that compounds',
    description:
      'Chemistry Olympiads, maths games, robotics camps—every challenge adds momentum to the next build.',
    icon: <Beaker className="h-5 w-5 text-primary" />,
  },
];

const quickFacts = [
  {
    label: 'Domotic room OS',
    detail: 'Coordinating sensors, automation, and storytelling in one interface.',
  },
  {
    label: 'Security lab',
    detail: 'Translating CTF and red-team learnings into onboarding flows with guardrails.',
  },
  {
    label: 'Narrative portfolio',
    detail: 'Motion-first storytelling to explain how experiments become products.',
  },
];

export default function AboutSummary() {
  return (
    <section className="relative py-32 sm:py-36">
      <div className="container mx-auto px-6 sm:px-10">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div className="space-y-10">
            <FadeIn delay={0.05} className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/80 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 backdrop-blur">
              <span>Building with empathy & grit</span>
            </FadeIn>

            <FadeIn>
              <h2 className="text-balance font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
                Curious, precise, and obsessed with turning experiments into experiences.
              </h2>
            </FadeIn>

            <FadeIn delay={0.12} className="space-y-5 text-lg text-muted-foreground/90">
              <p>
                My journey moves between science labs, cybersecurity ranges, and digital storytelling.
                Every project is a playground where I can stress-test ideas, understand systems deeply,
                and surface them with a calm, considered aesthetic.
              </p>
              <p>
                From automating physical spaces to building motion-led interfaces, I pursue work that feels
                human, resilient, and slightly magical—yet backed by the rigor required for production.
              </p>
            </FadeIn>

            <FadeIn delay={0.18} className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 py-6 text-base font-semibold shadow-glow hover:shadow-featured"
              >
                <Link href="/about">
                  Read the full timeline
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border/60 bg-card/80 px-8 py-6 text-base font-semibold backdrop-blur hover:border-primary/40 hover:bg-primary/10"
              >
                <Link href="mailto:giordano.fornari@gmail.com">Request a resume</Link>
              </Button>
            </FadeIn>

            <StaggerOnView className="grid gap-6 sm:grid-cols-2">
              {highlightCards.map((item, index) => (
                <FadeIn
                  key={item.title}
                  delay={0.22 + index * 0.05}
                  className="border-glow flex gap-4 rounded-2xl border border-border/60 bg-card/80 p-6 backdrop-blur-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/12 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground/85">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </StaggerOnView>
          </div>

          <FadeIn
            delay={0.15}
            className="relative rounded-[2.75rem] border border-border/50 bg-card/85 p-6 shadow-soft backdrop-blur-3xl"
          >
            <div className="pointer-events-none absolute inset-0 rounded-[2.75rem]">
              <div className="absolute inset-0 rounded-[2.75rem] bg-[radial-gradient(circle_at_top,_hsla(var(--primary),0.18),_transparent_60%)] opacity-80" />
              <div className="absolute inset-0 rounded-[2.75rem] bg-[linear-gradient(140deg,_hsla(var(--secondary),0.14),_transparent,_hsla(var(--accent),0.18))]" />
            </div>

            <div className="relative overflow-hidden rounded-[2.25rem] border border-border/50">
              <Image
                src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80"
                alt="Giordano Fornari working on creative technology"
                width={720}
                height={900}
                className="h-[480px] w-full object-cover object-center"
                data-ai-hint="creative technologist portrait"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/86 via-background/10 to-transparent" />
            </div>

            <div className="relative mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-card/80 px-5 py-3 text-sm text-muted-foreground/85 backdrop-blur">
                <span className="uppercase tracking-[0.2em] text-muted-foreground/80">
                  Currently shaping
                </span>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  Portfolio R&D
                </span>
              </div>
              <div className="rounded-2xl border border-border/50 bg-card/80 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  Spotlight builds
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground/90">
                  {quickFacts.map((fact) => (
                    <li key={fact.label} className="leading-snug">
                      <span className="font-semibold text-foreground">{fact.label}</span>
                      <span className="ml-2 text-muted-foreground/80">— {fact.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
