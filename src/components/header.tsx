"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { FadeIn } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Learning & Growth", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClasses =
    "relative rounded-full px-4 py-2 text-sm md:text-base font-medium text-muted-foreground/85 transition-colors hover:text-primary hover:bg-primary/5 data-[active=true]:text-primary data-[active=true]:bg-primary/10 data-[active=true]:font-semibold";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-border/60 bg-card/80 backdrop-blur-2xl shadow-[0_20px_80px_-60px_rgba(56,189,248,0.45)]"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-10 xl:px-16">
        <div className="flex h-20 items-center justify-between">
          <FadeIn delay={0.03} className="flex items-center gap-3">
            <Link
              href="/"
              className="group flex items-center gap-3 rounded-full border border-border/60 bg-card/90 px-5 py-2 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Image
                src="https://avatars.githubusercontent.com/u/152636135?v=4"
                alt="Giordano Fornari"
                width={32}
                height={32}
                className="rounded-full transition duration-500 group-hover:scale-105"
              />
              <span className="tracking-tight">Giordano Fornari</span>
            </Link>
            <div className="hidden flex-col text-xs text-muted-foreground/60 sm:flex">
              <span className="text-[13px] font-medium tracking-[0.2em] uppercase">Portfolio of work</span>
              <span className="text-[12px] tracking-[0.1em] uppercase text-muted-foreground/75">
                Security · Experiments · Motion
              </span>
            </div>
          </FadeIn>

          <nav className="hidden items-center gap-3 lg:flex">
            {navItems.map((item, index) => (
              <FadeIn key={item.label} delay={0.04 * (index + 1)}>
                <Link
                  href={item.href}
                  data-active={pathname === item.href}
                  className={navLinkClasses}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary via-secondary to-primary transition-transform duration-300",
                      pathname === item.href ? "scale-x-100" : "",
                    )}
                  />
                </Link>
              </FadeIn>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="hidden rounded-full px-6 py-2 text-xs font-semibold uppercase tracking-[0.45em] shadow-glow hover:shadow-featured lg:inline-flex"
            >
              <Link href="/contact">Let&apos;s build</Link>
            </Button>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-border/60"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] border-border/60 bg-card/80 backdrop-blur-2xl sm:w-[340px]"
              >
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-border/60 pb-4">
                    <Link
                      href="/"
                      className="flex items-center gap-3 rounded-full border border-border/60 bg-card/80 px-4 py-2 text-sm font-semibold text-foreground"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Image
                        src="https://avatars.githubusercontent.com/u/152636135?v=4"
                        alt="Giordano Fornari"
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                      <span>Giordano Fornari</span>
                    </Link>
                    <ThemeToggle />
                  </div>
                  <nav className="mt-8 flex flex-col gap-4">
                    {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={cn(
                          "rounded-2xl border border-transparent px-4 py-3 text-sm font-semibold uppercase tracking-[0.35em] transition hover:border-primary/40 hover:bg-primary/10",
                          pathname === item.href
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "text-foreground",
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Button
                      asChild
                      size="lg"
                      className="mt-4 rounded-full px-8 py-6 text-sm font-semibold uppercase tracking-[0.45em]"
                    >
                      <Link
                        href="/contact"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Let&apos;s build
                      </Link>
                    </Button>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
