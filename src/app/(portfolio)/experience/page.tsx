
"use client";
import { useState } from "react";
import Image from "next/image";
import { learningCategories } from "@/lib/learning-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Globe,
  Code2,
  ShieldCheck,
  Trophy,
  Award,
  BookOpenCheck,
} from "lucide-react";

const categoryIcons = {
  "Coding & Robotics": <Code2 className="h-5 w-5 mr-2" />,
  "Languages & Culture": <Globe className="h-5 w-5 mr-2" />,
  Cybersecurity: <ShieldCheck className="h-5 w-5 mr-2" />,
  Competitions: <Trophy className="h-5 w-5 mr-2" />,
  Certifications: <Award className="h-5 w-5 mr-2" />,
};

const activityTypeIcons: { [key: string]: React.ReactNode } = {
  Workshop: <BookOpenCheck className="h-4 w-4" />,
  "Summer Camp": <BookOpenCheck className="h-4 w-4" />,
  "Study Trip": <Globe className="h-4 w-4" />,
  Event: <BookOpenCheck className="h-4 w-4" />,
  "Training Program": <BookOpenCheck className="h-4 w-4" />,
  "CTF Competition": <Trophy className="h-4 w-4" />,
  Competition: <Trophy className="h-4 w-4" />,
  Certification: <Award className="h-4 w-4" />,
  "Workshop / Lab": <BookOpenCheck className="h-4 w-4" />,
};

type Activity = (typeof learningCategories)[number]["activities"][number] & { imageUrl?: string };

export default function LearningGrowthPage() {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="learning-growth" className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Learning & Personal Growth
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A journey of continuous learning, from immersive workshops to
            international competitions.
          </p>
        </div>

        <Tabs defaultValue={learningCategories[0].title} className="mt-16">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto">
            {learningCategories.map((category) => (
              <TabsTrigger
                key={category.title}
                value={category.title}
                className="flex items-center justify-center py-2"
              >
                {categoryIcons[category.title as keyof typeof categoryIcons]}
                <span>{category.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedActivity(null)}>
            {learningCategories.map((category) => (
              <TabsContent key={category.title} value={category.title}>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
                  {category.activities.map((activity, index) => (
                     <DialogTrigger asChild key={index} onClick={() => setSelectedActivity(activity)}>
                      <Card
                        tabIndex={0}
                        className="group flex flex-col bg-card/70 backdrop-blur-lg border border-border/60 dark:border-white/10 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:border-primary/40 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
                      >
                        <div className="relative h-48 w-full overflow-hidden">
                          <Image
                            src={activity.imageUrl || `https://picsum.photos/400/300?random=${index + 1}`}
                            alt={activity.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={activity.type.toLowerCase()}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/80 transition-colors" />
                          <div className="absolute top-4 left-4">
                            <Badge variant="secondary" className="flex items-center gap-2">
                              {activityTypeIcons[activity.type as keyof typeof activityTypeIcons]}
                              {activity.type}
                            </Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <CardTitle className="font-headline text-2xl text-foreground group-hover:text-primary transition-colors">
                            {activity.name}
                          </CardTitle>
                          <CardDescription className="flex items-center text-base pt-1">
                            <span className="font-semibold">{activity.year}</span>
                            <span className="mx-2">&bull;</span>
                            <span>{activity.location}</span>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <p className="text-muted-foreground line-clamp-3">
                            {activity.description}
                          </p>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                  ))}
                </div>
              </TabsContent>
            ))}
             {selectedActivity && (
              <DialogContent className="sm:max-w-2xl bg-card/80 backdrop-blur-xl border border-border/60 dark:border-white/20 p-0">
                <div className="relative h-64 w-full rounded-t-lg overflow-hidden">
                    <Image
                        src={selectedActivity.imageUrl || `https://picsum.photos/800/400?random=${learningCategories.flatMap(c => c.activities).indexOf(selectedActivity) + 1}`}
                        alt={selectedActivity.name}
                        fill
                        className="object-cover"
                        data-ai-hint={selectedActivity.type.toLowerCase()}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>
                <div className="p-6">
                    <DialogHeader>
                    <div className="flex items-center gap-4">
                        <Badge variant="secondary" className="flex items-center gap-2 mb-2">
                            {activityTypeIcons[selectedActivity.type as keyof typeof activityTypeIcons]}
                            {selectedActivity.type}
                        </Badge>
                    </div>
                    <DialogTitle className="font-headline text-4xl text-foreground">
                        {selectedActivity.name}
                    </DialogTitle>
                    <DialogDescription className="text-lg text-muted-foreground pt-1">
                        <span className="font-semibold">{selectedActivity.year}</span>
                        <span className="mx-2">&bull;</span>
                        <span>{selectedActivity.location}</span>
                    </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 text-base text-foreground/90">
                    {selectedActivity.description}
                    </div>
                </div>
              </DialogContent>
            )}
          </Dialog>
        </Tabs>
      </section>
    </div>
  );
}
