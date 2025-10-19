'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FadeIn, StaggerOnView } from '@/components/motion/scroll-reveal';
import { SectionHeading } from '@/components/section-heading';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, Link as LinkIcon } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  dataAiHint: string;
  githubUrl?: string;
  liveUrl?: string;
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasGithub = project.githubUrl && project.githubUrl !== '#';
  const hasLive = project.liveUrl && project.liveUrl !== '#';

  return (
    <FadeIn
      delay={0.08 * index}
      className="group relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-card/80 shadow-soft backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 blur-2xl" />
      </div>
      <div className="relative z-10 grid gap-8 p-6 sm:p-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/60">
          <Image
            src={project.imageUrl}
            alt={project.title}
            width={1200}
            height={720}
            className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
            data-ai-hint={project.dataAiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
          <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground/80 backdrop-blur">
            <span>Case Study</span>
          </div>
        </div>
        <div className="space-y-5">
          <h3 className="font-display text-2xl text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <p className="text-base text-muted-foreground/90">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border/60 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-primary/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        {(hasGithub || hasLive) && (
          <div className="flex items-center gap-3">
            {hasGithub ? (
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="border border-border/60 bg-card/80 px-4 text-sm text-muted-foreground/90 hover:border-primary/40 hover:bg-primary/10"
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </a>
              </Button>
            ) : null}
            {hasLive ? (
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="border border-border/60 bg-card/80 px-4 text-sm text-muted-foreground/90 hover:border-primary/40 hover:bg-primary/10"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkIcon className="mr-2 h-4 w-4" />
                  Live
                </a>
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </FadeIn>
  );
}

export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  return (
    <section id="featured-projects" className="relative py-32 sm:py-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Featured work"
          title="Engineering ideas that glow with personality."
          description="Selected experiments and builds that blend design sensitivity with robust engineering."
        />

        <StaggerOnView className="mt-16 grid gap-10 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </StaggerOnView>

        <FadeIn className="mt-14 text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-border/60 bg-card/80 px-8 py-6 text-base font-semibold backdrop-blur hover:bg-card/90"
          >
            <Link href="/projects">
              See all projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
