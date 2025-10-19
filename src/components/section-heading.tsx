'use client';

import { FadeIn } from '@/components/motion/scroll-reveal';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const alignment =
    align === 'left'
      ? 'mx-0 text-left lg:text-left'
      : 'mx-auto text-center lg:text-center';

  return (
    <FadeIn as="div" className={cn('max-w-3xl', alignment, className)}>
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary/80">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 text-lg text-muted-foreground/90 sm:text-xl">
          {description}
        </p>
      ) : null}
    </FadeIn>
  );
}
