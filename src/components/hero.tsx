import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Abstract background"
        fill
        quality={80}
        priority
        className="object-cover"
        data-ai-hint="abstract tech"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-background/80" />
      <div className="relative z-10 flex flex-col items-center text-center text-white p-4">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl">
          Crafting Digital Excellence
        </h1>
        <p className="mt-6 max-w-2xl font-body text-lg text-primary-foreground/90 sm:text-xl">
          Innovative solutions for a complex world. Explore my work and see how I turn ideas into reality.
        </p>
        <div className="mt-10">
          <Button asChild size="lg" className="font-bold">
            <Link href="#projects">
              View My Work
              <ArrowDown className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
