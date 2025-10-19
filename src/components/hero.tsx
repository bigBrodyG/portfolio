'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { FadeIn, StaggerOnView } from '@/components/motion/scroll-reveal';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Cpu,
  CircuitBoard,
} from 'lucide-react';

const quickStats = [
  {
    label: 'Hands-on projects',
    value: '15+',
    description: 'IoT builds, experiential interfaces, security tooling.',
  },
  {
    label: 'Deep focus areas',
    value: '3',
    description: 'Cybersecurity, embedded systems, product design.',
  },
  {
    label: 'Latest achievement',
    value: 'Silver',
    description: 'Olicyber National Finals · 2024 cohort.',
  },
];

const signatureFocus = [
  {
    title: 'Security at the core',
    description: 'Hardening every product with adversarial thinking.',
    icon: <ShieldCheck className="h-4 w-4 text-primary" />,
  },
  {
    title: 'Playful experiences',
    description: 'Cinematic motion and narrative clarity in the UI.',
    icon: <Sparkles className="h-4 w-4 text-primary" />,
  },
  {
    title: 'Hardware to cloud',
    description: 'Linking Arduino, ESP32, and automation to the web.',
    icon: <CircuitBoard className="h-4 w-4 text-primary" />,
  },
  {
    title: 'AI-assisted workflows',
    description: 'Embedding AI into the build process without losing control.',
    icon: <Cpu className="h-4 w-4 text-primary" />,
  },
];

const currentThreads = [
  'Designing an immersive domotic control hub.',
  'Transforming CTF learnings into safer onboarding flows.',
  'Producing animated case studies that feel like short films.',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-32%] h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_hsl(var(--primary)/0.35)_0%,_transparent_65%)] blur-[120px] opacity-60" />
        <div className="absolute -left-28 bottom-[-25%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_hsl(var(--secondary)/0.25)_0%,_transparent_60%)] blur-[120px] opacity-55" />
        <div className="absolute -right-24 top-[28%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,_hsl(var(--accent)/0.25)_0%,_transparent_60%)] blur-[100px] opacity-55" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-32 pt-28 sm:px-10 md:pt-36">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
          <div className="space-y-12">
            <div className="flex flex-wrap items-center gap-4">
              <FadeIn
                delay={0.05}
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/90 px-6 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-primary/80 backdrop-blur"
              >
                <span>Hi, I&apos;m Giordano Fornari</span>
              </FadeIn>
              <FadeIn delay={0.08}>
                <span className="rounded-full border border-border/60 bg-card/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/80 backdrop-blur">
                  Parma · Italy · Remote friendly
                </span>
              </FadeIn>
            </div>

            <FadeIn>
              <h1 className="text-balance font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[68px]">
                I craft secure, story-driven experiences that make people whisper
                <span className="ml-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  “ohhh, gorgeous”.
                </span>
              </h1>
            </FadeIn>

            <FadeIn
              delay={0.12}
              className="max-w-2xl space-y-4 text-lg text-muted-foreground/90 sm:text-xl"
            >
              <p>
                I build with heart and a hacker’s curiosity—wiring sensors at 2am,
                sketching flows in notebooks, and asking how a product can feel
                alive <em>and</em> resilient. My happiest place is when a prototype
                becomes an experience people remember.
              </p>
              <p>
                From national cyber finals to domotic rooms, I chase ideas that
                demand both precision and imagination. I love translating that
                energy into software that feels personal—like it knows the person
                behind the screen.
              </p>
            </FadeIn>

            <StaggerOnView className="grid gap-4 sm:grid-cols-2">
              {signatureFocus.map((focus, index) => (
                <FadeIn key={focus.title} delay={0.16 + index * 0.05}>
                  <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card/80 p-4 backdrop-blur">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {focus.icon}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {focus.title}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground/80">
                        {focus.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </StaggerOnView>

            <FadeIn
              delay={0.24}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-semibold shadow-glow hover:shadow-featured"
                >
                  <Link href="/projects">
                    View flagship projects
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full border-border/60 bg-card/80 px-8 py-6 text-base font-semibold backdrop-blur hover:border-primary/40 hover:bg-primary/10"
                >
                  <Link href="/contact">Book a discovery session</Link>
                </Button>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground/75">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>Silver medalist · Olicyber National Finals 2024</span>
              </div>
            </FadeIn>

            <FadeIn delay={0.28} className="grid gap-4 sm:grid-cols-3">
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-border/60 bg-card/85 p-5 backdrop-blur"
                >
                  <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground/70">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-4xl text-foreground">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground/80 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              ))}
            </FadeIn>

            <FadeIn delay={0.32}>
              <blockquote className="rounded-3xl border border-border/60 bg-card/85 p-6 text-base italic leading-relaxed text-muted-foreground/85 backdrop-blur">
                “I want the work to feel like a confident handshake—steady,
                sincere, and just a little unexpected. If someone whispers
                ‘gorgeous’ under their breath, that’s the moment I build for.”
              </blockquote>
            </FadeIn>
          </div>

          <FadeIn
            delay={0.2}
            className="relative mx-auto w-full max-w-[540px] rounded-[3rem] border border-border/50 bg-card/85 p-7 shadow-soft backdrop-blur-3xl lg:mx-0"
          >
            <div className="pointer-events-none absolute inset-0 rounded-[3rem]">
              <div className="absolute inset-0 rounded-[3rem] bg-[radial-gradient(circle_at_top,_hsla(var(--primary),0.18),_transparent_65%)] opacity-80" />
              <div className="absolute inset-0 rounded-[3rem] bg-[linear-gradient(145deg,_hsla(var(--secondary),0.16),_transparent,_hsla(var(--accent),0.18))]" />
            </div>

            <div className="relative overflow-hidden rounded-[2.4rem] border border-border/50">
              <Image
                src="/images/bkg3.jpg"
                alt="Creative workspace with technology"
                width={900}
                height={1125}
                className="h-[520px] w-full object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 bg-background/55 px-6 py-4 text-sm text-muted-foreground/85 backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-primary/60" />
                <p>
                  Midnight sessions, lo-fi loops, and that spark when circuits and UI speak the same language.
                </p>
              </div>
            </div>

            <div className="relative mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-border/50 bg-card/80 px-5 py-3 text-sm text-muted-foreground/85 backdrop-blur">
                <span className="uppercase tracking-[0.2em] text-muted-foreground/80">
                  Threads I&apos;m pulling
                </span>
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                  In progress
                </span>
              </div>
              <div className="rounded-2xl border border-border/50 bg-card/80 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Current experiments
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground/85">
                  {currentThreads.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-snug">
                      <span className="mt-1 h-2 w-2 rounded-full bg-primary/75" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border/50 bg-card/80 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Toolchain I reach for
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-muted-foreground/80">
                  {['Framer Motion', 'Next.js 15', 'TypeScript', 'Docker', 'Tailwind CSS'].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-border/50 bg-card/75 px-3 py-1"
                      >
                        {tool}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div className="rounded-2xl border border-border/50 bg-card/80 p-5 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Why it matters
                </p>
                <p className="mt-3 text-sm text-muted-foreground/90">
                  Crafting with empathy and technical honesty means the people using my work feel considered and safe.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
