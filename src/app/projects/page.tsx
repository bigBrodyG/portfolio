

import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects, schoolProjects, type Project, type SchoolProject } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Github, Link as LinkIcon } from "lucide-react";

function ProjectCard({ project }: { project: Project }) {
  const hasLiveUrl = project.liveUrl && project.liveUrl !== "#";
  return (
    <Card
      key={project.title}
      className="group overflow-hidden transition-all duration-300 ease-in-out hover:shadow-primary/20 bg-background/90 dark:bg-card/60 backdrop-blur-lg border border-border/60 dark:border-white/10 shadow-2xl"
    >
      <CardHeader className="p-0">
        <div className="relative h-60 w-full overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={project.dataAiHint}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl text-primary-foreground">{project.title}</CardTitle>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
        </div>
        <p className="mt-4 text-base text-muted-foreground">{project.description}</p>
      </CardContent>
      <CardFooter className="px-6 pb-6 flex justify-end gap-2">
        {project.githubUrl && (
          <Button variant="ghost" size="icon" asChild>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        )}
        {hasLiveUrl && (
          <Button variant="ghost" size="icon" asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <LinkIcon className="h-5 w-5" />
              <span className="sr-only">Live Demo</span>
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

function SchoolProjectCard({ project }: { project: SchoolProject }) {
  const hasLiveUrl = project.liveUrl && project.liveUrl !== "#";
  return (
    <Card className="group relative overflow-hidden border border-border/60 dark:border-white/10 bg-background/90 dark:bg-card/70 shadow-xl backdrop-blur-md transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-primary/20">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary/60 to-secondary/60 opacity-80" />
      <div className="pointer-events-none absolute inset-0 opacity-0 bg-[radial-gradient(circle_at_top,#6366f126,transparent_55%)] transition-opacity duration-500 group-hover:opacity-100" />
      <CardHeader className="relative space-y-4 pb-0">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="font-headline text-2xl text-primary-foreground">{project.title}</CardTitle>
          {project.language && (
            <Badge variant="secondary" className="font-medium bg-primary/15 text-primary-foreground border border-primary/30">
              {project.language}
            </Badge>
          )}
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">{project.description}</p>
      </CardHeader>
      <CardContent className="relative pt-0">
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary-foreground border border-primary/20">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="relative px-6 pb-6 flex items-center justify-between gap-2">
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground/80">
          Academic Build
        </div>
        <div className="flex gap-2">
          {project.githubUrl && (
            <Button variant="ghost" size="icon" asChild className="hover:text-primary">
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </Button>
          )}
          {hasLiveUrl && (
            <Button variant="ghost" size="icon" asChild className="hover:text-primary">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <LinkIcon className="h-5 w-5" />
                <span className="sr-only">Live Demo</span>
              </a>
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}


export default function ProjectsPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="projects" className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
              Featured Work
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A selection of projects that showcase my skills and passion for
              creating impactful digital experiences.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
      </section>

      <section id="school-projects" className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
              School Exercises and Projects
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A collection of work from my academic journey and personal explorations.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
            {schoolProjects.map((project) => (
              <SchoolProjectCard key={project.title} project={project} />
            ))}
          </div>
      </section>
    </div>
  );
}
