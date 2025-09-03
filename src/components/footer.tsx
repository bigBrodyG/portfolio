import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { name: "GitHub", icon: Github, url: "https://github.com/bigBrodyG" },
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/giordi/" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/fornari.giordano" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Link href="/" className="flex items-center gap-3 font-headline text-lg font-bold">
            <Image src="https://avatars.githubusercontent.com/u/152636135?v=4" alt="Giordano Fornari" width={24} height={24} className="rounded-full" />
            <span>Giordano Fornari</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Giordano Fornari. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <Button key={social.name} variant="ghost" size="icon" asChild>
                <a href={social.url} target="_blank" rel="noopener noreferrer">
                  <social.icon className="h-5 w-5" />
                  <span className="sr-only">{social.name}</span>
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
