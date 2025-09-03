
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSummary() {
  return (
    <section className="py-24 sm:py-32 bg-[#2a211c]">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="lg:col-start-1">
              <Card className="bg-card/50 backdrop-blur-lg border-white/10 p-8 lg:p-12 shadow-2xl">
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
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg lg:-mb-12 lg:mt-12">
              <Image
                src="https://images.unsplash.com/photo-1705475025559-ad8efdedc74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzY2hvb2wlMjBlbmdlbmVlcnxlbnwwfHx8fDE3NTY5MTI0NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Student engineer working on a project"
                fill
                className="object-cover"
                data-ai-hint="student engineer"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
