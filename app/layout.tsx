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
  title: { default: 'Evan Walter', template: '%s | Evan Walter' },
  description:
    'Software engineer with 5+ years of experience shipping full-stack and AI applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sourceCodePro.variable} ${schibstedGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="flex min-h-dvh flex-col">
            <a
              href="#main"
              className="bg-background text-primary sr-only z-50 rounded-md border px-4 py-2 underline focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
            >
              Skip to main content
            </a>
            <SiteHeader />

            <main id="main" tabIndex={-1} className="flex-1 py-10 outline-none">
              <Container>{children}</Container>
            </main>

            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
