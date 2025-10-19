import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ThemeProvider } from '@/components/theme-provider';
import { AuroraBackground } from '@/components/visuals/aurora-background';
import { ScrollProgressBar } from '@/components/scroll-progress';
import {
  Inter,
  JetBrains_Mono,
  Manrope,
} from 'next/font/google';

const bodyFont = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const displayFont = Manrope({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Giordano Fornari · Portfolio',
  description:
    'Giordano Fornari is a builder exploring cybersecurity, embedded systems, and immersive digital experiences. Discover projects, experiments, and learning journeys.',
  openGraph: {
    title: 'Giordano Fornari · Portfolio',
    description:
      'Cybersecurity explorer and creative technologist crafting immersive experiences.',
    type: 'website',
    siteName: 'Giordano Fornari',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Giordano Fornari · Portfolio',
    description:
      'Cybersecurity explorer and creative technologist crafting immersive experiences.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          bodyFont.variable,
          displayFont.variable,
          monoFont.variable,
          'font-body antialiased min-h-screen bg-background text-foreground',
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ScrollProgressBar />
          <div className="relative flex min-h-dvh flex-col">
            <div className="pointer-events-none absolute inset-0 -z-10">
              <AuroraBackground className="opacity-90" />
              <div className="absolute inset-0 bg-grid opacity-40 mix-blend-soft-light" />
            </div>
            <Header />
            <main className="relative flex-1">
              <div className="relative z-10">{children}</div>
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
