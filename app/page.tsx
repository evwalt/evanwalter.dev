import Link from 'next/link';

import { ExternalLink } from '@/components/external-link';

const projects: {
  name: string;
  principle: string;
  description: string;
  stack: string[];
  href: string;
  writeUp?: string;
}[] = [
  {
    name: 'Genawatt Saver',
    principle: 'Architect for business outcomes',
    description:
      "I translated a client's business requirements into a production application that helps California electricity customers switch to better rate plans, launching within two weeks of contract signing.",
    stack: ['TypeScript', 'Next.js', 'Microsoft Graph', 'Stripe'],
    href: 'https://genawatt.com',
  },
  {
    name: 'MCP Guardrail Gateway',
    principle: 'Enforce limits in code',
    description:
      'A prompt is only a request. MCP Guardrail Gateway demonstrates five attacks on an AI agent: all five succeed without guardrails, and the gateway blocks every one.',
    stack: ['Python', 'MCP', 'SQLite'],
    href: 'https://github.com/evwalt/mcp-guardrail-gateway',
    writeUp: '/writing/mcp-guardrail-gateway-findings',
  },
  {
    name: 'Licensing Workflow API',
    principle: 'Record every decision',
    description:
      'Licensing Workflow API moves a license application from draft to decision and logs who changed each status, when, and why.',
    stack: ['C#', 'ASP.NET Core', 'T-SQL', 'Azure'],
    href: 'https://github.com/evwalt/licensing-workflow-api',
  },
  {
    name: 'Feeder Power Flow Lab',
    principle: 'Verify against an independent source',
    description:
      'Feeder Power Flow Lab compares its power grid simulation with published IEEE results before I trust its solar study.',
    stack: ['Python', 'OpenDSS'],
    href: 'https://github.com/evwalt/feeder-powerflow-lab',
  },
  {
    name: 'Vulnerability Triage Lab',
    principle: 'Treat model output as untrusted input',
    description:
      'In Vulnerability Triage Lab, fixed rules rank the security findings, and each AI-drafted triage note must pass two validation checks before use.',
    stack: ['Python', 'Trivy', 'SQLite'],
    href: 'https://github.com/evwalt/vuln-triage-lab',
  },
  {
    name: 'Filing Season Performance Lab',
    principle: 'Test the outcome under load',
    description:
      'Filing Season Performance Lab simulates peak season on a tax-filing service, and then confirms that the service saved every filing it acknowledged.',
    stack: ['C#', 'ASP.NET Core', 'k6', 'JMeter'],
    href: 'https://github.com/evwalt/filing-season-perf-lab',
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">Evan Walter</h1>
        <h2 className="text-3xl font-semibold tracking-tight">
          Software Engineer, Full-Stack and AI
        </h2>
        <p className="text-muted-foreground text-lg">
          {`I have 5+ years of experience shipping full-stack and AI applications, including software for Navy clinical systems serving 30,000+ users and an on-device AI application that cut a 10-hour vendor risk review to 10 minutes. I'm looking for a full-time engineering role where I can own problems like these from start to finish.`}
        </p>
      </section>

      <section className="bg-card space-y-2 rounded-lg border p-5">
        <h2 className="text-lg font-semibold">AI Security Research Showcase</h2>
        <p className="text-muted-foreground">
          Interactive demonstrations of security operations, agent guardrails, vulnerability triage,
          and emerging AI security research.
        </p>
        <Link
          href="/ai-security"
          className="text-primary inline-block font-medium underline underline-offset-4"
        >
          Explore the research and demonstrations
        </Link>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">How I build with AI</h2>
        <p className="text-muted-foreground text-lg">
          Coding agents write much of my code now. My job is to decide what to build, set the
          limits, and prove that it works. These projects show how:
        </p>
        {projects.map((project) => (
          <div key={project.name} className="rounded-lg border p-5">
            <h3 className="text-lg font-medium">{project.principle}</h3>
            <p className="text-muted-foreground mt-2">{project.description}</p>
            <p className="text-muted-foreground mt-3 font-mono text-sm">
              {project.stack.join(' · ')}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
              <ExternalLink href={project.href} className="text-primary underline">
                {project.name}
              </ExternalLink>
              {project.writeUp && (
                <Link href={project.writeUp} className="text-primary underline">
                  Read the write-up
                  <span className="sr-only"> on {project.name}</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* <section className="grid gap-4 sm:grid-cols-3"> */}
      {/*   <Link */}
      {/*     href="/projects" */}
      {/*     className="hover:bg-muted/40 hover:border-primary/90 group rounded-lg border p-4 transition-colors" */}
      {/*   > */}
      {/*     <div className="group-hover:text-primary font-medium">Projects</div> */}
      {/*     <div className="text-muted-foreground text-sm">Selected work and case studies.</div> */}
      {/*   </Link> */}
      {/**/}
      {/*   <Link */}
      {/*     href="/writing" */}
      {/*     className="group hover:bg-muted/40 hover:border-primary/90 rounded-lg border p-4 transition-colors" */}
      {/*   > */}
      {/*     <div className="group-hover:text-primary font-medium">Writing</div> */}
      {/*     <div className="text-muted-foreground text-sm"> */}
      {/*       Notes on building, learning, and decisions. */}
      {/*     </div> */}
      {/*   </Link> */}
      {/**/}
      {/*   <Link */}
      {/*     href="/about" */}
      {/*     className="group hover:bg-muted/40 hover:border-primary/90 rounded-lg border p-4 transition-colors" */}
      {/*   > */}
      {/*     <div className="group-hover:text-primary font-medium">About</div> */}
      {/*     <div className="text-muted-foreground text-sm"> */}
      {/*       Background, values, and what I’m optimizing for. */}
      {/*     </div> */}
      {/*   </Link> */}
      {/* </section> */}
    </div>
  );
}
