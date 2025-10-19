"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getPersonalJourneyStory } from "@/app/actions";
import { experienceTimelineForAI } from "@/lib/data";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { FadeIn, StaggerOnView } from "@/components/motion/scroll-reveal";
import Timeline from "@/components/timeline";

const focusAreas = [
  {
    title: "Security meets storytelling",
    description:
      "Silver medalist at the Olicyber National Finals and constantly translating adversarial thinking into playful, resilient interfaces.",
  },
  {
    title: "Experimentation mindset",
    description:
      "Microcontrollers, IoT, and creative coding experiments—each build starts curious, then matures into something reliable.",
  },
  {
    title: "Learning in public",
    description:
      "From Chemistry Olympics to robotics camps and university labs, growth happens by showing up, asking questions, and iterating fast.",
  },
];

export default function AboutPage() {
  const [story, setStory] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchStory() {
      const { story: generatedStory, error } = await getPersonalJourneyStory(
        experienceTimelineForAI,
      );
      if (error) {
        toast({
          variant: "destructive",
          title: "Generation Error",
          description: error,
        });
        setStory([
          "There was an issue crafting my story at the moment. Please check back later!",
        ]);
      } else if (generatedStory) {
        setStory(generatedStory.split("\n\n"));
      }
      setLoading(false);
    }
    fetchStory();
  }, [toast]);

  return (
    <div className="relative">
      <section className="relative overflow-hidden pb-24 pt-32 sm:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-[-20%] h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_hsl(var(--primary)/0.35)_0%,_transparent_60%)] blur-3xl opacity-70" />
          <div className="absolute -left-32 bottom-[-25%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,_hsl(var(--secondary)/0.25)_0%,_transparent_60%)] blur-3xl opacity-70" />
        </div>
        <div className="container mx-auto px-6 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
            <div className="space-y-8">
              <FadeIn delay={0.05} className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-muted-foreground/80">
                <span>About</span>
              </FadeIn>
              <FadeIn>
                <h1 className="text-balance font-display text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
                  From science labs to cyber ranges—curiosity keeps leading the
                  way.
                </h1>
              </FadeIn>
              <div className="space-y-6">
                {loading
                  ? Array.from({ length: 4 }).map((_, index) => (
                      <Skeleton key={index} className="h-6 w-full bg-muted/40 dark:bg-white/10" />
                    ))
                  : story.map((paragraph, index) => (
                      <FadeIn
                        key={index}
                        delay={0.1 + index * 0.05}
                        className="text-lg text-muted-foreground/90"
                      >
                        {paragraph}
                      </FadeIn>
                    ))}
              </div>
            </div>
            <FadeIn
              as="div"
              delay={0.2}
              y={40}
              className="relative overflow-hidden rounded-[2.2rem] border border-border/50 bg-card/80 p-6 shadow-soft backdrop-blur-xl"
            >
              <div className="absolute inset-x-8 -top-12">
                <div className="h-24 w-full rounded-full bg-gradient-to-r from-primary/30 via-transparent to-secondary/30 blur-3xl" />
              </div>
              <div className="relative overflow-hidden rounded-[1.8rem] border border-border/50">
                <Image
                  src="/images/bkg3.jpg"
                  alt="Immersive technology setup"
                  width={720}
                  height={900}
                  className="h-[420px] w-full object-cover"
                  data-ai-hint="technology workspace"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/5 to-transparent" />
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-border/50 bg-card/80 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Current focus
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground/90">
                    Bridging cyber defence with immersive storytelling through
                    interactive, resilient experiences.
                  </p>
                </div>
                <div className="rounded-2xl border border-border/50 bg-card/80 p-4 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Latest builds
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground/85">
                    <li>• Domotic room orchestration with Arduino & ESP32</li>
                    <li>• Embedded experiments blending sensors with AI</li>
                    <li>• Portfolio experiences with cinematic motion</li>
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 sm:px-10">
          <StaggerOnView className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((area, index) => (
              <FadeIn
                key={area.title}
                delay={0.05 * index}
                className="border-glow rounded-3xl border border-border/60 bg-card/80 p-6 backdrop-blur-xl"
              >
                <h3 className="font-display text-xl text-foreground">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground/90">
                  {area.description}
                </p>
              </FadeIn>
            ))}
          </StaggerOnView>
        </div>
      </section>

      <Timeline />
    </div>
  );
}
