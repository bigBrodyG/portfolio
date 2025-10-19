"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { SectionHeading } from "@/components/section-heading";
import { FadeIn } from "@/components/motion/scroll-reveal";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Github, Linkedin, Instagram, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

const socialLinks = [
  { href: "https://github.com/bigBrodyG", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com/in/giordi/", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.instagram.com/fornari.giordano", label: "Instagram", icon: Instagram },
];

export default function ContactPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }

  return (
    <div className="relative pb-32 pt-32 sm:pt-36">
      <div className="container mx-auto px-6 sm:px-10">
        <SectionHeading
          eyebrow="Contact"
          title="Tell me about the experience you want to build."
          description="Share an idea, a problem, or a wild experiment. I reply within a day—let's design something memorable."
          align="left"
          className="max-w-4xl"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <FadeIn
            as="div"
            className="border-glow overflow-hidden rounded-[2.5rem] border border-border/60 bg-card/80 p-10 shadow-soft backdrop-blur-3xl sm:p-12"
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-10"
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                          Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className="h-12 rounded-2xl border-border/60 bg-card/80 text-foreground shadow-inner shadow-black/10 focus-visible:border-primary/40 focus-visible:ring-primary/40"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                          Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="your.email@example.com"
                            className="h-12 rounded-2xl border-border/60 bg-card/80 text-foreground shadow-inner shadow-black/10 focus-visible:border-primary/40 focus-visible:ring-primary/40"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
                        Message
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell me about your project or inquiry"
                          className="min-h-[180px] rounded-3xl border-border/60 bg-card/80 text-foreground shadow-inner shadow-black/10 focus-visible:border-primary/40 focus-visible:ring-primary/40"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  size="lg"
                  className="w-full justify-center rounded-3xl px-8 py-6 text-base font-semibold shadow-glow hover:shadow-featured"
                >
                  Send message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </Form>
          </FadeIn>

          <FadeIn
            delay={0.15}
            className="border-glow flex flex-col gap-6 rounded-[2.5rem] border border-border/60 bg-card/80 p-8 shadow-soft backdrop-blur-3xl sm:p-10"
          >
            <div className="space-y-3">
              <h3 className="font-display text-2xl text-foreground">
                Prefer async?
              </h3>
              <p className="text-sm text-muted-foreground/90">
                Drop a message anytime. I&apos;m based in Parma (Italy) and work
                flexibly across time zones.
              </p>
            </div>
            <div className="space-y-4 rounded-2xl border border-border/60 bg-card/80 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Email
              </p>
              <Link
                href="mailto:giordano.fornari@gmail.com"
                className="text-lg text-foreground transition hover:text-primary"
              >
                giordano.fornari@gmail.com
              </Link>
            </div>
            <div className="space-y-4 rounded-2xl border border-border/60 bg-card/80 p-5">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Availability
              </p>
              <p className="text-sm text-muted-foreground/85">
                Open to collaborations, mentorship, and speaking opportunities.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Socials
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <Button
                    key={social.label}
                    asChild
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 rounded-full border border-border/60 bg-card/80 px-4 text-sm text-muted-foreground/85 transition hover:border-primary/40 hover:bg-primary/10"
                  >
                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-4 w-4" />
                      {social.label}
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
