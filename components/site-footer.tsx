import Link from 'next/link';
import { Container } from '@/components/container';
import { ExternalLink } from '@/components/external-link';

export function SiteFooter() {
  return (
    <footer className="border-t">
      <Container className="flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} Evan Walter</p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <Link
            href="/"
            className="text-muted-foreground hover:text-primary py-1 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/ai-security"
            className="text-muted-foreground hover:text-primary py-1 whitespace-nowrap transition-colors"
          >
            AI Security
          </Link>
          <Link
            href="/writing"
            className="text-muted-foreground hover:text-primary py-1 transition-colors"
          >
            Writing
          </Link>
          <ExternalLink
            href="https://github.com/evwalt"
            className="text-muted-foreground hover:text-primary py-1 transition-colors"
          >
            GitHub
          </ExternalLink>
          <ExternalLink
            href="https://www.linkedin.com/in/evanwalterdev"
            className="text-muted-foreground hover:text-primary py-1 transition-colors"
          >
            LinkedIn
          </ExternalLink>
        </nav>
      </Container>
    </footer>
  );
}
