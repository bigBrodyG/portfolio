'use client';

import { cn } from '@/lib/utils';

type AuroraBackgroundProps = {
  className?: string;
  intensity?: 'subtle' | 'hero';
};

export function AuroraBackground({
  className,
  intensity = 'hero',
}: AuroraBackgroundProps) {
  const blur = intensity === 'hero' ? 'blur-3xl' : 'blur-2xl';
  const blend = 'mix-blend-multiply dark:mix-blend-screen';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden opacity-70 dark:opacity-85',
        blur,
        className,
      )}
    >
      <div className={cn('absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_hsl(var(--primary)/0.45)_0%,_transparent_65%)] animate-blob', blend)} />
      <div className={cn('absolute left-[8%] top-[45%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,_hsl(var(--secondary)/0.35)_0%,_transparent_65%)] animate-blob', blend)} />
      <div className={cn('absolute -bottom-48 right-[12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,_hsl(var(--accent)/0.32)_0%,_transparent_65%)] animate-blob', blend)} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_hsla(210,40%,92%,0.12),_transparent_55%)] opacity-70 dark:opacity-60" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,_hsla(var(--primary)/0.12),_transparent,_hsla(var(--secondary)/0.12))] mix-blend-multiply dark:mix-blend-screen animate-aurora" />
    </div>
  );
}
