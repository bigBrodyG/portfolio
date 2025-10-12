
'use client';

import Link from 'next/link';
import { experiences } from "@/lib/data";
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

function TimelineItem({ item, index, isPreview }: { item: (typeof experiences)[number], index: number, isPreview?: boolean }) {
    const { ref, isInView } = useInView({ threshold: 0.2, triggerOnce: true });
    return (
        <div ref={ref} className="relative mb-12">
          <div className={cn(`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`)}>
            <div className={cn(`w-1/2 transition-all duration-500 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`,
                          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
              <div className={`bg-card/50 p-6 rounded-lg shadow-lg border border-border/30 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                <p className="text-sm font-semibold text-primary">{item.date}</p>
                <h3 className="mt-1 text-xl font-bold text-primary-foreground">{item.title}</h3>
                <p className="mt-1 text-base font-medium text-muted-foreground">{item.school}</p>
                <div className="mt-4 space-y-4 text-base text-muted-foreground">
                  {item.description.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
                {!isPreview && item.details && (
                    <div className="mt-4 text-base text-muted-foreground">
                        <h4 className="font-semibold text-primary-foreground mb-2">Notable experiences:</h4>
                        <ul className={`list-disc ${index % 2 === 0 ? 'list-inside' : 'pl-5'}`}>
                            {item.details.map((detail, dIndex) => (
                                <li key={dIndex}>{detail}</li>
                            ))}
                        </ul>
                    </div>
                )}
              </div>
            </div>
             <div className={cn("z-10 flex items-center justify-center w-12 h-12 bg-primary rounded-full ring-8 ring-background text-primary-foreground absolute left-1/2 -translate-x-1/2 shadow-lg shadow-primary/30 transition-all duration-500",
                          isInView ? "scale-100" : "scale-0")}>
              {item.icon}
            </div>
          </div>
        </div>
    )
}

export default function Timeline({ isPreview = false }: { isPreview?: boolean }) {
    const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

    if (!experiences || experiences.length === 0) {
        return null;
    }

    const displayedExperiences = isPreview ? experiences.slice(0, 1) : experiences;

  return (
    <section id="timeline" className="py-24 sm:py-32 bg-background -mt-24">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn("text-center mb-16 transition-all duration-500 pt-24", isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            My Journey
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A timeline of my academic and personal growth.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -ml-px w-0.5 h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" aria-hidden="true" />
          {displayedExperiences.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} isPreview={isPreview} />
          ))}
        </div>
        {isPreview && (
          <div className="mt-8 text-center">
            <Button asChild size="lg" variant="outline" className="font-bold bg-transparent backdrop-blur-sm">
              <Link href="/about">
                Read the Full Story <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
