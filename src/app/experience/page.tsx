"use client";

import { Briefcase } from "lucide-react";
import { experiences } from "@/lib/data";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

function TimelineItem({
  experience,
  isLast,
}: {
  experience: (typeof experiences)[0];
  isLast: boolean;
}) {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={cn(
        "relative pl-8 animate-in-view",
        !isLast && "pb-12",
        isInView && "is-visible"
      )}
    >
      {!isLast && (
        <div className="absolute left-3 top-3 -ml-px mt-0.5 h-full w-0.5 bg-border" />
      )}
      <div className="absolute left-3 top-3 -ml-[5px] flex h-6 w-6 items-center justify-center rounded-full bg-primary ring-8 ring-background">
        <Briefcase className="h-3.5 w-3.5 text-primary-foreground" />
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-muted-foreground">{experience.date}</p>
        <h3 className="mt-1 font-headline text-xl font-semibold text-primary-foreground">
          {experience.title}
        </h3>
        <p className="mt-1 text-base font-medium text-primary">
          {experience.company}
        </p>
        <div className="mt-2 text-base text-muted-foreground space-y-2">
          {experience.description.split('. ').map((sentence, index) => (
            sentence.trim() && <p key={index}>{sentence.trim()}{sentence.endsWith('.') ? '' : '.'}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="experience" className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            My Professional Journey
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A timeline of my key roles, responsibilities, and achievements
            throughout my career.
          </p>
        </div>
        <Card className="mt-16 bg-card/50 backdrop-blur-lg border-white/10 shadow-2xl">
          <CardContent className="p-8">
              <div className="relative">
              {experiences.map((experience, index) => (
                  <TimelineItem
                  key={experience.title}
                  experience={experience}
                  isLast={index === experiences.length - 1}
                  />
              ))}
              </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
