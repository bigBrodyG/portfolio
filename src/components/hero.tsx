import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://picsum.photos/1920/1080"
        >
          <source src="https://studiocdn.prod.web.a.app/us-central1-studio-f15a3/projects/4NpQ99X4tVfV392AyowG/builds/default/latest/files/assets/hero-video.mp4" type="video/mp4" />
        </video>
      </div>
      <div className="relative z-10 flex flex-col items-center text-center text-white p-4">
        <div className="inline-flex items-center rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm border border-primary/30">
          <Star className="w-4 h-4 mr-2 text-yellow-400 fill-yellow-400" />
          <span>Available for new projects</span>
        </div>
        <h1 className="mt-6 font-headline text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          From Puzzles to Prototypes
        </h1>
        <p className="mt-6 max-w-2xl font-body text-lg text-primary-foreground/80 sm:text-xl">
          My passion has always been figuring things out—whether it's a science competition, a cybersecurity challenge, or an electronics project. I love the process of building, breaking, and learning, and I channel that energy into creating things that are both innovative and secure.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Button asChild size="lg" className="font-bold">
            <Link href="/projects">
              Explore My Work
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="font-bold bg-transparent backdrop-blur-sm">
            <Link href="/contact">
              Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
