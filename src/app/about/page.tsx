"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { getPersonalJourneyStory } from "@/app/actions";
import { experienceTimelineForAI } from "@/lib/data";
import { Skeleton } from "@/components/ui/skeleton";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import Timeline from "@/components/timeline";

function AnimatedParagraph({ text, delay }: { text: string; delay: number }) {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <p
      ref={ref}
      className={cn("animate-in-view text-lg text-muted-foreground", isInView && "is-visible")}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {text}
    </p>
  );
}

export default function AboutPage() {
  const [story, setStory] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchStory() {
      const { story: generatedStory, error } = await getPersonalJourneyStory(
        experienceTimelineForAI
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
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <section id="about" className="py-24 sm:py-32">
        <Card className="overflow-hidden bg-card shadow-2xl">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 items-center lg:grid-cols-2">
              <div className="p-8 lg:p-12">
                <h2 className="font-headline text-3xl font-bold tracking-tight text-card-foreground sm:text-4xl">
                  About me
                </h2>
                <div className="mt-8 space-y-6">
                  {loading ? (
                    <>
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-6 w-5/6" />
                      <Skeleton className="h-6 w-full" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-6 w-full" />
                    </>
                  ) : (
                    story.map((paragraph, index) => (
                      <AnimatedParagraph
                        key={index}
                        text={paragraph}
                        delay={index * 100}
                      />
                    ))
                  )}
                </div>
              </div>
              <div className="relative h-full w-full">
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-full">
                  <Image
                    src="https://picsum.photos/600/800"
                    alt="Portrait"
                    fill
                    className="object-cover lg:rounded-l-none rounded-b-lg lg:rounded-r-lg"
                    data-ai-hint="man portrait"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 dark:from-black/50 dark:to-transparent lg:rounded-r-lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      <Timeline />
    </div>
  );
}
