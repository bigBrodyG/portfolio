
'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSummary() {
    const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <section 
      className="relative py-24 sm:py-32 bg-cover bg-center -mt-24" 
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1705475025559-ad8efdedc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzY2hvb2wlMjBlbmdlbmVlcnxlbnwwfHx8fDE3NTY5MTI0NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080')" }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1">
          <div className="mx-auto max-w-3xl text-center">
            <Card ref={ref} className={cn("bg-card/70 backdrop-blur-md border-white/10 p-8 lg:p-12 shadow-2xl transition-all duration-500", 
                        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10")}>
              <CardContent className="p-0">
                <span className="text-primary font-semibold uppercase tracking-wider font-headline">About Me</span>
                <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground mt-2">
                  A Journey Fueled by Curiosity and Creation
                </h2>
                <p className="mt-6 text-lg text-muted-foreground">
                  My journey into technology was sparked by a passion for science and ignited by hands-on creation. From competing in the Chemistry Olympics to building embedded systems with Arduino and diving deep into cybersecurity, I thrive on turning complex challenges into tangible solutions.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  This path, marked by competitive achievement and a relentless drive to learn, has shaped me into a dedicated problem-solver committed to building a safer, more innovative future.
                </p>
                <div className="mt-8">
                  <Button asChild size="lg" variant="outline" className="font-bold bg-transparent backdrop-blur-sm">
                    <Link href="/about">
                      Learn More About My Journey <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
