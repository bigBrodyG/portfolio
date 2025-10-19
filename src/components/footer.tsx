import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/bigBrodyG" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/giordi/" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/fornari.giordano" },
];

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Learning", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-card/80 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_hsla(var(--primary),0.18),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,_hsla(var(--secondary),0.12),_transparent,_hsla(var(--accent),0.12))]" />
      </div>
      <div className="relative container mx-auto px-6 py-16 sm:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-full border border-border/60 bg-card/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-muted-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Image
                src="https://avatars.githubusercontent.com/u/152636135?v=4"
                alt="Giordano Fornari"
                width={28}
                height={28}
                className="rounded-full"
              />
              <span>Giordano Fornari</span>
            </Link>
            <p className="max-w-xl text-sm text-muted-foreground/85">
              Designing immersive, resilient experiences across cybersecurity,
              IoT, and creative technology. Curious by nature, precise by
              practice.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  asChild
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 rounded-full border border-border/60 bg-card/80 px-4 text-sm text-muted-foreground/80 transition hover:border-primary/40 hover:bg-primary/10"
                >
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-4 w-4" />
                    {social.name}
                    <ArrowUpRight className="h-3 w-3" />
                    <span className="sr-only">{social.name}</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Quick links
            </p>
            <nav className="grid gap-2 text-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full border border-transparent px-4 py-2 text-muted-foreground/80 transition hover:border-primary/30 hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="space-y-2 rounded-2xl border border-border/60 bg-card/80 p-5">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                Email
              </p>
              <Link
                href="mailto:giordano.fornari@gmail.com"
                className="text-sm text-foreground transition hover:text-primary"
              >
                giordano.fornari@gmail.com
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Giordano Fornari. Crafted with curiosity.</p>
          <p className="text-muted-foreground/60">
            Built with Next.js, Framer Motion, and a hint of aurora.
          </p>
        </div>
      </div>
    </footer>
  );
}
