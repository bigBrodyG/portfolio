"use client";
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
  Certification: <Award className="h-4 w-4" />,
};

export default function LearningGrowthPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section id="learning-growth" className="py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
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

          {learningCategories.map((category) => (
            <TabsContent key={category.title} value={category.title}>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 mt-8">
                {category.activities.map((activity, index) => (
                  <Card
                    key={index}
                    className="flex flex-col bg-card/50 backdrop-blur-lg border-white/10 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:border-primary/30 overflow-hidden"
                  >
                    <div className="relative h-48 w-full">
                       <Image
                        src={`https://picsum.photos/400/300?random=${index + 1}`}
                        alt={activity.name}
                        fill
                        className="object-cover"
                        data-ai-hint={activity.type.toLowerCase()}
                      />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl text-primary-foreground">
                        {activity.name}
                      </CardTitle>
                      <CardDescription className="flex items-center text-base pt-2">
                        {
                          activityTypeIcons[
                            activity.type as keyof typeof activityTypeIcons
                          ]
                        }
                        <span className="ml-2">{activity.type}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">
                        {activity.description}
                      </p>
                    </CardContent>
                    <div className="flex justify-between items-center p-6 pt-0">
                      <Badge variant="secondary">{activity.location}</Badge>
                      <Badge variant="outline">{activity.year}</Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}
