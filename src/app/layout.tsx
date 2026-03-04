import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Giordano Fornari',
  description: 'The official portfolio of Giordano Fornari.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
