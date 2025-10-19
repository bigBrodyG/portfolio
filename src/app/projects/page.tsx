import Image from "next/image";
import { projects, schoolProjects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn, StaggerOnView } from "@/components/motion/scroll-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Link as LinkIcon } from "lucide-react";

type Project = {
  title: string;
  description: string;
  imageUrl?: string | null;
  tags: string[];
  dataAiHint?: string;
  githubUrl?: string;
  liveUrl?: string;
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasGithub = project.githubUrl && project.githubUrl !== "#";
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasImage = project.imageUrl && project.imageUrl !== "#";

  return (
    <FadeIn
      delay={0.05 * index}
      className="border-glow group flex h-full flex-col overflow-hidden rounded-[2.2rem] border border-border/60 bg-card/80 shadow-soft backdrop-blur-xl transition hover:border-primary/40"
    >
      {hasImage ? (
        <div className="relative h-60 w-full overflow-hidden">
          <Image
            src={project.imageUrl as string}
            alt={project.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            data-ai-hint={project.dataAiHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent" />
        </div>
      ) : (
        <div className="relative h-32 w-full overflow-hidden border-b border-border/50 bg-gradient-to-br from-primary/10 via-card/60 to-secondary/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_hsla(var(--primary),0.28),_transparent_70%)]" />
          <div className="relative flex h-full items-center justify-between px-6">
            <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs uppercase tracking-[0.32em] text-muted-foreground/80">
              Study repository
            </span>
            <div className="flex gap-2">
              {project.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/50 bg-background/60 px-2 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-5 p-6">
        <div className="space-y-3">
          <h3 className="font-display text-2xl text-foreground">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground/85">
            {project.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="border border-border/60 bg-primary/10 text-xs uppercase tracking-[0.3em] text-primary/80"
            >
              {tag}
            </Badge>
          ))}
        </div>
        {(hasGithub || hasLive) && (
          <div className="mt-auto flex items-center gap-3">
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

function ProjectSection({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: Project[];
}) {
  return (
    <section className="py-24 sm:py-28">
      <SectionHeading
        title={title}
        description={description}
        align="left"
        className="max-w-3xl"
      />
      <StaggerOnView className="mt-16 grid gap-8 md:grid-cols-2">
        {items.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </StaggerOnView>
    </section>
  );
}

export default function ProjectsPage() {
  return (
    <div className="relative pb-32 pt-32 sm:pt-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Projects"
          title="Experiments, prototypes, and systems built to be lived with."
          description="From smart rooms to playful web experiences, here’s a growing archive of work where imagination met execution."
          align="left"
          className="max-w-4xl"
        />

        <ProjectSection
          title="Featured builds"
          description="Projects that blend design sensitivity with robust engineering."
          items={projects}
        />
        <ProjectSection
          title="Learning archive"
          description="Exercises, labs, and collaborations from school and beyond."
          items={schoolProjects as Project[]}
        />
      </div>
    </div>
  );
}
