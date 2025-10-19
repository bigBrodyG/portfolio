'use client';

import { motion, type MotionProps } from 'framer-motion';
import { forwardRef, type ComponentType, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type MotionTag = keyof typeof motion;

type FadeInProps = MotionProps & {
  as?: MotionTag;
  className?: string;
  children: ReactNode;
  delay?: number;
  amount?: number;
  y?: number;
};

const easeCurve = [0.21, 1, 0.23, 1];

export const FadeIn = forwardRef<any, FadeInProps>(function FadeIn(
  {
    as = 'div',
    className,
    children,
    delay = 0,
    amount = 0.35,
    y = 36,
    transition,
    ...rest
  },
  ref,
) {
  const MotionComponent =
    (motion as Record<string, ComponentType<any>>)[as] ?? motion.div;

  return (
    <MotionComponent
      ref={ref}
      className={cn('will-change-transform', className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: 0.85,
        delay,
        ease: easeCurve,
        ...transition,
      }}
      {...rest}
    >
      {children}
    </MotionComponent>
  );
});

type StaggerOnViewProps = MotionProps & {
  as?: MotionTag;
  className?: string;
  children: ReactNode;
  delayChildren?: number;
  stagger?: number;
  amount?: number;
};

export function StaggerOnView({
  as = 'div',
  className,
  children,
  delayChildren = 0.15,
  stagger = 0.12,
  amount = 0.4,
  ...rest
}: StaggerOnViewProps) {
  const MotionComponent =
    (motion as Record<string, ComponentType<any>>)[as] ?? motion.div;

  return (
    <MotionComponent
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      {...rest}
    >
      {children}
    </MotionComponent>
  );
}
