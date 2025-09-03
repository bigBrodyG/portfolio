
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function AboutSummary() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12 items-center">
          <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://picsum.photos/600/800"
              alt="Portrait"
              fill
              className="object-cover"
              data-ai-hint="man portrait"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
          </div>
          <div>
            <span className="text-primary font-semibold uppercase tracking-wider font-headline">About Me</span>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground mt-2">
              A Passionate Creator of Digital Experiences
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              With a background in both design and development, I specialize in building beautiful, functional, and user-centered digital products. My journey into technology was driven by a desire to solve complex problems and create tangible solutions that make a difference.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              When I'm not coding, you can find me exploring the latest in AI, contributing to open-source projects, or hiking in the great outdoors.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" variant="outline" className="font-bold bg-transparent backdrop-blur-sm">
                <Link href="/about">
                  Learn More About My Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
