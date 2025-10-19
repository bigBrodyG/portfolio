'use client';

import Link from 'next/link';
import { experiences } from '@/lib/data';
import { FadeIn, StaggerOnView } from '@/components/motion/scroll-reveal';
import { SectionHeading } from '@/components/section-heading';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type TimelineProps = {
  isPreview?: boolean;
};

export default function Timeline({ isPreview = false }: TimelineProps) {
  if (!experiences || experiences.length === 0) {
    return null;
  }

  const items = isPreview ? experiences.slice(0, 2) : experiences;

  return (
    <section id="timeline" className="relative py-32 sm:py-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Journey"
          title="Every win starts with relentless curiosity."
          description="A growing narrative of competitions, labs, and experiments where curiosity collided with discipline."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent md:block" />
          <StaggerOnView className="space-y-10">
            {items.map((item, index) => (
              <FadeIn
                key={`${item.title}-${index}`}
                as="article"
                delay={0.05 * index}
                className="group relative isolate overflow-hidden rounded-3xl border border-border/50 bg-card/85 p-8 shadow-soft backdrop-blur-xl md:ml-0"
              >
                <div className="pointer-events-none absolute -inset-px rounded-[1.8rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/18 via-transparent to-secondary/18 blur-2xl" />
                </div>
                <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                  <div className="flex shrink-0 items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary shadow-glow">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground/70">
                        {item.date}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground/75">
                        {item.school}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4 text-base leading-relaxed text-muted-foreground/90 md:flex-1">
                    {item.description.map((paragraph, pIndex) => (
                      <p key={pIndex}>{paragraph}</p>
                    ))}
                    {!isPreview && item.details ? (
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground/70">
                          Highlights
                        </p>
                        <ul className="mt-3 space-y-2 pl-4 text-sm text-muted-foreground/80">
                          {item.details.map((detail, dIndex) => (
                            <li key={dIndex} className="list-disc">
                              {detail}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              </FadeIn>
            ))}
          </StaggerOnView>

          {isPreview ? (
            <FadeIn className="mt-14 text-center">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-border/60 bg-card/80 px-8 py-6 text-base font-semibold backdrop-blur hover:bg-card/90"
              >
                <Link href="/about">
                  Dive deeper into the timeline
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </FadeIn>
          ) : null}
        </div>
      </div>
    </section>
  );
}
