
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function Hero() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1629472149364-c2a475141a3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwcm9qZWN0b3IlMjBzY3JlZW58ZW58MHx8fHwxNzU3MTEyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Hero background image"
          fill
          className="object-cover"
          priority
          data-ai-hint="man award"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className={cn("relative z-10 flex flex-col items-center text-center text-white p-4 transition-all duration-500", isMounted ? "opacity-100" : "opacity-0")}>
        <div className={cn("inline-flex items-center rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm border border-primary/30 transition-all duration-500 delay-100", isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
          <Star className="w-4 h-4 mr-2 text-yellow-400 fill-yellow-400" />
          <span>Available for new projects</span>
        </div>
        <h1 className={cn("mt-6 font-headline text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 transition-all duration-500 delay-200", isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
          Giordano Fornari
        </h1>
        <p className={cn("mt-6 max-w-2xl font-body text-lg text-primary-foreground/80 sm:text-xl transition-all duration-500 delay-300", isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
          My passion has always been figuring things out—whether it's a science competition, a cybersecurity challenge, or an electronics project. I love the process of building, breaking, and learning, and I channel that energy into creating things that are both innovative and secure.
        </p>
        <div className={cn("mt-10 flex items-center gap-4 transition-all duration-500 delay-400", isMounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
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
