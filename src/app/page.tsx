import Link from 'next/link';
import Hero from '@/components/hero';
import FeaturedProjects from '@/components/featured-projects';
import { projects } from '@/lib/data';
import AboutSummary from '@/components/about-summary';
import Skills from '@/components/skills';
import Timeline from '@/components/timeline';
import { FadeIn } from '@/components/motion/scroll-reveal';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-10">
        <AboutSummary />
        <Timeline isPreview />
        <FeaturedProjects projects={projects.slice(0, 3)} />
        <Skills />
        <section className="relative pb-32">
          <div className="container mx-auto px-6 sm:px-10">
            <FadeIn
              as="div"
              className="border-glow overflow-hidden rounded-[2.5rem] border border-border/60 bg-gradient-to-r from-card/90 via-card/80 to-card/90 p-10 text-center shadow-soft backdrop-blur-xl sm:p-14"
            >
              <div className="mx-auto max-w-3xl space-y-6">
                <h2 className="font-display text-3xl text-foreground sm:text-4xl">
                  Let&apos;s craft something unforgettable together.
                </h2>
                <p className="text-lg text-muted-foreground/90">
                  Whether it&apos;s a secure system, a playful interface, or an IoT
                  experiment, I&apos;m ready to collaborate on bold ideas that push
                  boundaries.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="px-8 py-6 text-base font-semibold shadow-glow hover:shadow-featured"
                  >
                    <Link href="/contact">
                      Start a project
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="px-8 py-6 text-base font-semibold border-border/60 bg-card/80 backdrop-blur hover:bg-card/90"
                  >
                    <Link href="/projects">Browse the archive</Link>
                  </Button>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>
    </>
  );
}
