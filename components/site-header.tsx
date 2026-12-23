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
      <Container className="flex flex-wrap items-center justify-between gap-x-5 pt-2 pb-3 sm:h-14 sm:flex-nowrap sm:py-0">
        <Link
          href="/"
          className="hover:text-primary font-semibold tracking-tight whitespace-nowrap sm:mr-auto"
        >
          Evan Walter
        </Link>

        {/* On phones the links take their own row below the name so that all of them fit. */}
        <nav
          aria-label="Main"
          className="order-last flex w-full items-center gap-4 text-sm sm:order-none sm:w-auto"
        >
          <Link
            href="/"
            className="text-muted-foreground hover:text-primary hidden py-1 transition-colors sm:inline"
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
      </Container>
    </header>
  );
}
