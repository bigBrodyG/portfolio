
'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Link as LinkIcon } from "lucide-react";

type Project = {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  dataAiHint: string;
};

function ProjectCard({ project, index }: { project: Project, index: number }) {
    const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });
  return (
    <Card
      ref={ref}
      className={cn("group overflow-hidden transition-all duration-500 ease-in-out hover:shadow-primary/20 bg-card/50 backdrop-blur-lg border-white/10 shadow-2xl", 
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <CardHeader className="p-0">
        <div className="relative h-60 w-full overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={project.dataAiHint}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl text-primary-foreground">
          {project.title}
        </CardTitle>
         <div className="mt-2 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <p className="mt-4 text-base text-muted-foreground">
          {project.description}
        </p>
      </CardContent>
      <CardFooter className="px-6 pb-6 flex justify-end gap-2">
        <Button variant="ghost" size="icon" asChild>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <LinkIcon className="h-5 w-5" />
            <span className="sr-only">Live Demo</span>
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}


export default function FeaturedProjects({ projects }: { projects: Project[] }) {
  const { ref, isInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="featured-projects" className="py-24 sm:py-32 bg-black -mt-24">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className={cn("text-center transition-all duration-500 pt-24", isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            Featured Work
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Here are a couple of projects I'm particularly proud of. You can
            see more of my work on the projects page.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline" className="font-bold bg-transparent backdrop-blur-sm">
            <Link href="/projects">
              View All Projects <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
