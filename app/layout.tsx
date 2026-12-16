import type { Metadata } from 'next';
import { Schibsted_Grotesk, Source_Code_Pro } from 'next/font/google';
import './globals.css';

import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Container } from '@/components/container';

// Schibsted Grotesk was drawn for a news publisher: plain enough for long reading, with enough
// character in the headings that the site does not look like a starter template.
const schibstedGrotesk = Schibsted_Grotesk({
  variable: '--font-schibsted-grotesk',
  subsets: ['latin'],
});

const sourceCodePro = Source_Code_Pro({
  variable: '--font-source-code-pro',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Evan Walter',
  description:
    'Evan Walter builds software products, currently RLS Guard, a Postgres Row-Level Security auditing tool, and brings production engineering experience across React, TypeScript, and full-stack systems.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sourceCodePro.variable} ${schibstedGrotesk.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />

            <main className="flex-1 py-10">
              <Container>{children}</Container>
            </main>

            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
