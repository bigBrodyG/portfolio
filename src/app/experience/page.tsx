"use client";

import { useState } from "react";
import Image from "next/image";
import { learningCategories } from "@/lib/learning-data";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn, StaggerOnView } from "@/components/motion/scroll-reveal";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  BookOpenCheck,
  Code2,
  Globe,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

const categoryIcons: Record<string, JSX.Element> = {
  "Coding & Robotics": <Code2 className="h-5 w-5 text-primary" />,
  "Languages & Culture": <Globe className="h-5 w-5 text-primary" />,
  Cybersecurity: <ShieldCheck className="h-5 w-5 text-primary" />,
  Competitions: <Trophy className="h-5 w-5 text-primary" />,
  Certifications: <Award className="h-5 w-5 text-primary" />,
};

const activityTypeIcons: Record<string, JSX.Element> = {
  Workshop: <BookOpenCheck className="h-4 w-4" />,
  "Workshop / Lab": <BookOpenCheck className="h-4 w-4" />,
  "Summer Camp": <Sparkles className="h-4 w-4" />,
  "Study Trip": <Globe className="h-4 w-4" />,
  Event: <Sparkles className="h-4 w-4" />,
  "Training Program": <ShieldCheck className="h-4 w-4" />,
  "CTF Competition": <Trophy className="h-4 w-4" />,
  Competition: <Trophy className="h-4 w-4" />,
  Certification: <Award className="h-4 w-4" />,
};

type Activity = (typeof learningCategories)[number]["activities"][number];

export default function LearningGrowthPage() {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(
    null,
  );

  return (
    <div className="relative pb-32 pt-32 sm:pt-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Learning & growth"
          title="Immersive experiences that keep stretching the craft."
          description="Highlights from camps, labs, and competitions where curiosity met community and experimentation."
          align="left"
          className="max-w-4xl"
        />

        <Tabs
          defaultValue={learningCategories[0].title}
          className="mt-16 space-y-12"
        >
          <FadeIn
            as="div"
            className="overflow-x-auto rounded-full border border-border/60 bg-card/70 p-2 backdrop-blur"
          >
            <TabsList className="flex w-max gap-2 bg-transparent p-0">
              {learningCategories.map((category) => (
                <TabsTrigger
                  key={category.title}
                  value={category.title}
                  className="group flex items-center gap-2 rounded-full border border-transparent px-5 py-3 text-sm font-medium text-muted-foreground transition hover:border-primary/40 hover:bg-primary/10 data-[state=active]:border-primary/40 data-[state=active]:bg-primary/10 data-[state=active]:text-primary-foreground"
                >
                  <span className="hidden sm:inline-flex">
                    {categoryIcons[category.title] ?? (
                      <Sparkles className="h-5 w-5 text-primary" />
                    )}
                  </span>
                  <span>{category.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </FadeIn>

          <Dialog
            open={Boolean(selectedActivity)}
            onOpenChange={(isOpen) => !isOpen && setSelectedActivity(null)}
          >
            {learningCategories.map((category) => (
              <TabsContent key={category.title} value={category.title}>
                <StaggerOnView className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {category.activities.map((activity, index) => (
                    <DialogTrigger
                      key={`${activity.name}-${index}`}
                      asChild
                      onClick={() => setSelectedActivity(activity)}
                    >
                      <FadeIn
                        delay={0.05 * index}
                        className="border-glow group flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-border/60 bg-card/80 shadow-soft backdrop-blur-xl transition hover:border-primary/40"
                      >
                        <div className="relative h-48 w-full overflow-hidden">
                          <Image
                            src={
                              activity.imageUrl ||
                              `https://picsum.photos/400/300?random=${index + 1}`
                            }
                            alt={activity.name}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-105"
                            data-ai-hint={activity.type.toLowerCase()}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                          <div className="absolute left-5 top-5">
                            <Badge
                              variant="secondary"
                              className="flex items-center gap-2 border border-border/60 bg-card/80 text-xs uppercase tracking-[0.35em]"
                            >
                              {activityTypeIcons[activity.type] ?? (
                                <Sparkles className="h-4 w-4" />
                              )}
                              {activity.type}
                            </Badge>
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col gap-4 p-6">
                          <div>
                            <h3 className="font-display text-xl text-foreground">
                              {activity.name}
                            </h3>
                            <p className="mt-2 text-sm text-muted-foreground/80">
                              <span className="font-semibold">
                                {activity.year}
                              </span>
                              <span className="mx-2">•</span>
                              <span>{activity.location}</span>
                            </p>
                          </div>
                          <p className="line-clamp-3 text-sm text-muted-foreground/90">
                            {activity.description}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.35em] text-primary/70">
                            View highlight
                          </span>
                        </div>
                      </FadeIn>
                    </DialogTrigger>
                  ))}
                </StaggerOnView>
              </TabsContent>
            ))}

            <DialogContent className="sm:max-w-3xl border border-border/60 bg-card/80 p-0 backdrop-blur-3xl">
              {selectedActivity ? (
                <>
                  <div className="relative h-64 w-full overflow-hidden rounded-t-[1.5rem]">
                    <Image
                      src={
                        selectedActivity.imageUrl ||
                        `https://picsum.photos/800/400?random=${
                          learningCategories
                            .flatMap((c) => c.activities)
                            .indexOf(selectedActivity) + 1
                        }`
                      }
                      alt={selectedActivity.name}
                      fill
                      className="object-cover"
                      data-ai-hint={selectedActivity.type.toLowerCase()}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
                  </div>
                  <div className="space-y-4 p-6 sm:p-8">
                    <DialogHeader>
                      <Badge
                        variant="secondary"
                        className="flex w-fit items-center gap-2 border border-border/60 bg-card/70 text-xs uppercase tracking-[0.35em]"
                      >
                        {activityTypeIcons[selectedActivity.type] ?? (
                          <Sparkles className="h-4 w-4" />
                        )}
                        {selectedActivity.type}
                      </Badge>
                      <DialogTitle className="mt-4 font-display text-3xl text-foreground">
                        {selectedActivity.name}
                      </DialogTitle>
                      <DialogDescription className="text-sm text-muted-foreground/80">
                        <span className="font-semibold">
                          {selectedActivity.year}
                        </span>
                        <span className="mx-2">•</span>
                        <span>{selectedActivity.location}</span>
                      </DialogDescription>
                    </DialogHeader>
                    <p className="text-base text-muted-foreground/90">
                      {selectedActivity.description}
                    </p>
                  </div>
                </>
              ) : null}
            </DialogContent>
          </Dialog>
        </Tabs>
      </div>
    </div>
  );
}
