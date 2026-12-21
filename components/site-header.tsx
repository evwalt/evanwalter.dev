import Link from 'next/link';
import { Container } from '@/components/container';
import { ExternalLink } from '@/components/external-link';
import { ModeToggle } from '@/components/mode-toggle';

const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/writing', label: 'Writing' },
  { href: '/about', label: 'About' },
];

export function SiteHeader() {
  return (
    <header className="border-b">
      <Container className="flex h-14 items-center justify-between gap-2">
        <Link
          href="/"
          className="hover:text-primary font-semibold tracking-tight whitespace-nowrap"
        >
          Evan Walter
        </Link>

        <div className="flex items-center gap-1 sm:gap-5">
          <nav aria-label="Main" className="flex items-center gap-2 text-sm sm:gap-4">
            <Link
              href="/"
              className="text-muted-foreground hover:text-primary hidden py-1 transition-colors sm:inline"
            >
              Home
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
          {/* <nav className="flex items-center gap-4 text-sm"> */}
          {/*   {nav.map((item) => ( */}
          {/*     <Link */}
          {/*       key={item.href} */}
          {/*       href={item.href} */}
          {/*       className="text-muted-foreground hover:text-primary py-1 transition-colors" */}
          {/*     > */}
          {/*       {item.label} */}
          {/*     </Link> */}
          {/*   ))} */}
          {/* </nav> */}
          <div className="-mr-2 sm:mr-0">
            <ModeToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
