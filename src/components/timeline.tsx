
import { experiences } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Timeline() {
    if (!experiences || experiences.length === 0) {
        return null;
    }

  return (
    <section id="timeline" className="py-24 sm:py-32">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl text-primary-foreground">
            Professional Experience
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My journey through the professional world, one role at a time.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -ml-px w-0.5 h-full bg-border" aria-hidden="true" />
          {experiences.map((item, index) => (
            <div key={index} className="relative mb-12">
              <div className={`flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-card/50 backdrop-blur-lg border border-white/10 p-6 rounded-lg shadow-lg text-left ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <p className="text-sm font-semibold text-primary">{item.date}</p>
                    <h3 className="mt-1 text-xl font-bold text-primary-foreground">{item.title}</h3>
                    <p className="mt-1 text-base font-medium text-muted-foreground">{item.company}</p>
                    <p className="mt-4 text-base text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                 <div className="z-10 flex items-center justify-center w-12 h-12 bg-primary rounded-full ring-8 ring-background text-primary-foreground absolute left-1/2 -translate-x-1/2">
                  <Briefcase className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
