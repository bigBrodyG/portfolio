

import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects, schoolProjects } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Github, Link as LinkIcon } from "lucide-react";

type Project = {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  dataAiHint: string;
  githubUrl: string;
  liveUrl: string;
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      key={project.title}
      className="group overflow-hidden transition-all duration-300 ease-in-out hover:shadow-primary/20 bg-card/50 backdrop-blur-lg border-white/10 shadow-2xl"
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
        <Button variant="ghost" size="icon" asChild>
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            <LinkIcon className="h-5 w-5" />
            <span className="sr-only">Live Demo</span>
          </a>
        </Button>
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
              <ProjectCard key={project.title} project={project as Project} />
            ))}
          </div>
      </section>
    </div>
  );
}
