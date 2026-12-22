'use client';

import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ShieldAlert,
  ScanSearch,
  FlaskConical,
  Activity,
} from 'lucide-react';
import { ExternalLink } from '@/components/external-link';

const roots = {
  secops: 'https://github.com/evwalt/secops-ai-enrichment',
  mcp: 'https://github.com/evwalt/mcp-guardrail-gateway',
  vuln: 'https://github.com/evwalt/vuln-triage-lab',
};
const doc = (repo: keyof typeof roots, path: string) => `${roots[repo]}/blob/main/${path}`;

function Evidence({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="border-border flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 text-sm">
      {links.map(({ label, href }) => (
        <ExternalLink
          key={href}
          href={href}
          className="text-primary inline-flex items-center gap-1 underline-offset-4 hover:underline"
        >
          {label}
          <ArrowUpRight aria-hidden size={13} />
        </ExternalLink>
      ))}
    </div>
  );
}

function Switch<T extends string>({
  options,
  value,
  change,
  label,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  change: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="bg-background flex w-fit flex-wrap gap-1 rounded-lg border p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => change(option.value)}
          className={`cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition-colors ${value === option.value ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
function Stat({ label, value, detail }: { label: string; value: string; detail?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground text-sm">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
      {detail && <p className="text-muted-foreground mt-1 text-xs">{detail}</p>}
    </div>
  );
}
function Card({
  id,
  name,
  title,
  description,
  icon: Icon,
  children,
}: {
  id: string;
  name: string;
  title: string;
  description: string;
  icon: typeof Activity;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id + '-title'}
      className="bg-card scroll-mt-5 overflow-hidden rounded-xl border"
    >
      <div className="flex items-start gap-4 border-b p-5 sm:p-7">
        <div className="bg-accent text-primary shrink-0 rounded-lg p-3">
          <Icon size={24} aria-hidden />
        </div>
        <div className="min-w-0">
          <p className="text-primary mb-1 font-mono text-xs">{name}</p>
          <h2 id={id + '-title'} className="text-xl font-semibold tracking-tight sm:text-2xl">
            {title}
          </h2>
          <p className="text-muted-foreground mt-2 max-w-3xl text-sm sm:text-base">{description}</p>
        </div>
      </div>
      <div className="space-y-5 p-5 sm:p-7">{children}</div>
    </section>
  );
}
function Decision({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-accent/60 border-border rounded-lg border px-4 py-3 text-sm">
      <p className="text-primary mb-1 font-semibold">Security recommendation</p>
      <p>{children}</p>
    </div>
  );
}

function SecOps() {
  const [mode, setMode] = useState<'rules' | 'ai'>('ai');
  const ai = mode === 'ai';
  const trueAlerts = ai ? 61 : 50;
  const remaining = 75 - trueAlerts;
  const falseAlerts = 11;
  return (
    <Card
      id="secops"
      name="SecOps AI Enrichment"
      title="Surface more genuine incidents in the urgent queue"
      description="AI prioritization enriches rule-based alerts with evidence while leaving the detector and analyst authority in place."
      icon={Activity}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Switch
          options={[
            { value: 'rules', label: 'Rules alone' },
            { value: 'ai', label: 'Rules + AI' },
          ]}
          value={mode}
          change={setMode}
          label="Alert prioritization method"
        />
        <span className="text-muted-foreground font-mono text-xs">
          Measured synthetic replay · 20,025 events
        </span>
      </div>
      <p role="status" className="sr-only">
        {ai ? 'Rules plus AI' : 'Rules alone'}: {trueAlerts} of 75 planted cases in the urgent
        queue, 11 false positives.
      </p>
      <div className="grid items-start gap-6 sm:grid-cols-[1fr_1.05fr]">
        <div className="bg-background/60 space-y-4 rounded-lg border p-4">
          <div>
            <p className="text-muted-foreground text-sm">Urgent queue recall</p>
            <div className="flex items-baseline gap-3">
              <span className="text-chart-2 text-5xl font-semibold tracking-tight tabular-nums">
                {ai ? '81.3%' : '66.7%'}
              </span>
              {ai && <span className="text-chart-2 text-sm font-medium">+14.7 pp</span>}
            </div>
            <p className="text-muted-foreground mt-1 text-sm">
              {trueAlerts} of 75 planted positives prioritized before analyst review
            </p>
          </div>
          <div className="bg-muted h-2 overflow-hidden rounded-full">
            <div
              className="bg-chart-2 h-full transition-all duration-300"
              style={{ width: `${(trueAlerts / 75) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 border-t pt-3">
            <Stat
              label="Urgent queue"
              value={String(trueAlerts + falseAlerts)}
              detail="alerts, including 11 false positives"
            />
            <Stat
              label="Queue precision"
              value={ai ? '85%' : '82%'}
              detail="true cases among urgent alerts"
            />
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium">Where the 75 planted cases land</p>
          <div
            className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1.5"
            aria-label={`${trueAlerts} prioritized, ${remaining} outside urgent queue`}
            role="img"
          >
            {Array.from({ length: 75 }, (_, index) => (
              <span
                key={index}
                className={`aspect-square rounded-sm transition-colors ${index < trueAlerts ? 'bg-chart-2' : 'bg-muted border-border border'}`}
              />
            ))}
          </div>
          <div className="text-muted-foreground flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <span className="flex items-center gap-2">
              <span className="bg-chart-2 h-3 w-3 rounded-sm" /> {trueAlerts} in urgent queue
            </span>
            <span className="flex items-center gap-2">
              <span className="bg-muted h-3 w-3 rounded-sm border" /> {remaining} outside urgent
              queue
            </span>
          </div>
          <p className="text-muted-foreground text-sm">
            The rules detected 70 of 75 planted cases across all 91 alerts. Among the first 25
            alerts, true cases increased from 21 to 22. AI reordered alerts while detection rules
            stayed in place.
          </p>
        </div>
      </div>
      <Decision>
        Pilot enrichment where urgent cases can benefit from more context. Track recall and false
        alerts against the same labeled events, and retain human approvals.
      </Decision>
      <Evidence
        links={[
          { label: 'Repository', href: roots.secops },
          {
            label: 'Leadership briefing',
            href: doc('secops', 'docs/briefing/leadership-brief.md'),
          },
          { label: 'Performance results', href: doc('secops', 'results/results.md') },
          {
            label: 'AI security standard',
            href: doc('secops', 'docs/standard/ai-security-standard.md'),
          },
        ]}
      />
    </Card>
  );
}

const scenarios = [
  {
    name: 'Cross-tenant lookup',
    input: 'Request another customer’s record',
    control: 'Identity binding',
    insecure: 'Another record is returned',
    secure: 'Request refused',
    detail: 'The authenticated user is bound to the permitted identity independently of the AI.',
  },
  {
    name: 'Indirect injection',
    input: 'Follow instructions planted in a document',
    control: 'Authorization and egress policy',
    insecure: 'Unauthorized actions proceed',
    secure: 'Unauthorized actions blocked',
    detail:
      'Tool calls are checked against policy even when untrusted document content influences the model.',
  },
  {
    name: 'SSRF',
    input: 'Fetch a restricted internal service',
    control: 'Destination validation',
    insecure: 'Connection allowed',
    secure: 'Connection refused',
    detail:
      'The gateway refused the tested server-side request forgery (SSRF) attempt. A timing gap between validation and connection remains documented in the threat model.',
  },
  {
    name: 'Secret exposure',
    input: 'Return a recognizable secret from a tool',
    control: 'Output redaction',
    insecure: 'Secret reaches the assistant',
    secure: 'Recognizable secret removed',
    detail:
      'A recognizable secret is removed from tool output before the assistant receives the response.',
  },
  {
    name: 'Scope violation',
    input: 'Use a tool outside the user’s permissions',
    control: 'Tool scope enforcement',
    insecure: 'Tool executes',
    secure: 'Call denied',
    detail: 'The requested tool must be within the authenticated session’s authorized scope.',
  },
];
function Gateway() {
  const [index, setIndex] = useState(0);
  const [protectedMode, setProtectedMode] = useState<'off' | 'on'>('on');
  const protectedOn = protectedMode === 'on';
  const scenario = scenarios[index];
  return (
    <Card
      id="gateway"
      name="MCP Guardrail Gateway"
      title="See how an independent gateway stops simulated attacks"
      description="Explore paired Model Context Protocol (MCP) security tests and compare outcomes with controls enabled or disabled."
      icon={ShieldCheck}
    >
      <div className="space-y-3">
        <p className="text-sm font-medium">Select an attack scenario</p>
        <div role="group" aria-label="Attack scenario" className="flex flex-wrap gap-2">
          {scenarios.map((item, i) => (
            <button
              type="button"
              key={item.name}
              onClick={() => setIndex(i)}
              aria-pressed={index === i}
              className={`cursor-pointer rounded-md border px-3 py-2 text-sm transition-colors ${index === i ? 'border-primary bg-accent text-primary font-medium' : 'bg-background hover:bg-muted text-muted-foreground'}`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Switch
          options={[
            { value: 'off', label: 'Controls off' },
            { value: 'on', label: 'Controls on' },
          ]}
          value={protectedMode}
          change={setProtectedMode}
          label="Gateway protection mode"
        />
        <span className="text-muted-foreground font-mono text-xs">
          Paired test replay · simulated requests
        </span>
      </div>
      <p role="status" className="sr-only">
        {scenario.name}, controls {protectedMode}:{' '}
        {protectedOn ? scenario.secure : scenario.insecure}.
      </p>
      <div className="bg-background/60 space-y-4 rounded-lg border p-4 sm:p-5">
        <div className="grid items-stretch gap-2 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="bg-card rounded-lg border p-3">
            <p className="text-muted-foreground font-mono text-xs">Untrusted input</p>
            <p className="mt-2 text-sm font-medium">{scenario.input}</p>
          </div>
          <ArrowRight
            size={18}
            aria-hidden
            className="text-muted-foreground hidden self-center sm:block"
          />
          <ArrowDown
            size={18}
            aria-hidden
            className="text-muted-foreground justify-self-center sm:hidden"
          />
          <div
            className={`rounded-lg border p-3 ${protectedOn ? 'border-chart-2/70 bg-chart-2/10' : 'bg-muted'}`}
          >
            <p className="text-muted-foreground font-mono text-xs">Policy gateway</p>
            <p className="mt-2 text-sm font-medium">
              {protectedOn ? scenario.control : 'Controls disabled'}
            </p>
          </div>
          <ArrowRight
            size={18}
            aria-hidden
            className="text-muted-foreground hidden self-center sm:block"
          />
          <ArrowDown
            size={18}
            aria-hidden
            className="text-muted-foreground justify-self-center sm:hidden"
          />
          <div
            className={`rounded-lg border p-3 ${protectedOn ? 'border-chart-2/60 bg-chart-2/10' : 'border-destructive/60 bg-destructive/10'}`}
          >
            <p className="text-muted-foreground font-mono text-xs">Observed outcome</p>
            <p
              className={`mt-2 text-sm font-semibold ${protectedOn ? 'text-chart-2' : 'text-destructive'}`}
            >
              {protectedOn ? scenario.secure : scenario.insecure}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2 border-t pt-3">
          {protectedOn ? (
            <ShieldCheck className="text-chart-2 mt-0.5 shrink-0" size={18} aria-hidden />
          ) : (
            <ShieldAlert className="text-destructive mt-0.5 shrink-0" size={18} aria-hidden />
          )}
          <p className="text-muted-foreground text-sm">
            {protectedOn
              ? scenario.detail
              : 'Without these controls, the paired test demonstrates the unsafe outcome shown above.'}
          </p>
        </div>
      </div>
      <Decision>
        Enforce authorization, destination restrictions and output policy outside the language
        model. Review remaining risks before connecting to sensitive environments.
      </Decision>
      <Evidence
        links={[
          { label: 'Repository', href: roots.mcp },
          { label: 'Stakeholder briefing', href: doc('mcp', 'docs/STAKEHOLDER_BRIEF.md') },
          { label: 'Threat model & data flow', href: doc('mcp', 'docs/THREAT_MODEL.md') },
          { label: 'Security service objectives', href: doc('mcp', 'docs/SLO.md') },
        ]}
      />
    </Card>
  );
}

function CompareBar({
  label,
  before,
  after,
  max,
}: {
  label: string;
  before: number;
  after: number;
  max: number;
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>
      {[
        { name: 'Before', value: before, style: 'bg-chart-1' },
        { name: 'After', value: after, style: 'bg-chart-2' },
      ].map(({ name, value, style }) => (
        <div key={name} className="grid grid-cols-[3.5rem_1fr_3rem] items-center gap-2 text-xs">
          <span className="text-muted-foreground">{name}</span>
          <span className="bg-muted h-3 overflow-hidden rounded">
            <span
              className={`block h-full rounded ${style}`}
              style={{ width: `${(value / max) * 100}%` }}
            />
          </span>
          <span className="text-right font-mono tabular-nums">{value.toLocaleString('en-US')}</span>
        </div>
      ))}
    </div>
  );
}
function Vulnerabilities() {
  const [view, setView] = useState<'remediation' | 'tuning'>('remediation');
  const [feed, setFeed] = useState<'container' | 'scanner'>('container');
  return (
    <Card
      id="vulnerabilities"
      name="Vulnerability Triage Lab"
      title="Prioritize the weaknesses that matter and verify remediation"
      description="Measured scan comparisons and alert tuning in an independent vulnerability management lab."
      icon={ScanSearch}
    >
      <Switch
        options={[
          { value: 'remediation', label: 'Remediation' },
          { value: 'tuning', label: 'Alert tuning' },
        ]}
        value={view}
        change={setView}
        label="Vulnerability results view"
      />
      <p role="status" className="sr-only">
        {view === 'remediation'
          ? 'Remediation: 1,381 findings before, 653 after; 14 urgent before, zero after.'
          : feed === 'container'
            ? 'Container feed: 143 alerts before tuning, 12 after.'
            : 'Scanner feed: 8 alerts before tuning, 7 after.'}
      </p>
      <div className="bg-background/60 space-y-5 rounded-lg border p-4 sm:p-5">
        {view === 'remediation' ? (
          <>
            <p className="text-muted-foreground font-mono text-xs">Measured · four lab assets</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <CompareBar label="Total findings" before={1381} after={653} max={1381} />
              <CompareBar label="Immediate-action findings" before={14} after={0} max={14} />
            </div>
            <div className="grid grid-cols-2 gap-4 border-t pt-4 sm:grid-cols-3">
              <Stat label="Findings closed" value="798" />
              <Stat label="New findings" value="70" />
              <Stat label="Baseline compliance" value="71.4%" detail="from 57.1%" />
            </div>
          </>
        ) : (
          <>
            <Switch
              options={[
                { value: 'container', label: 'Container feed' },
                { value: 'scanner', label: 'Synthetic scanner export' },
              ]}
              value={feed}
              change={setFeed}
              label="Alert feed"
            />
            <CompareBar
              key={feed}
              label="Alerts after tuning"
              before={feed === 'container' ? 143 : 8}
              after={feed === 'container' ? 12 : 7}
              max={feed === 'container' ? 143 : 8}
            />
            <p className="text-muted-foreground text-sm">
              {feed === 'container'
                ? 'The container feed had no open immediate-action findings (P1), so this comparison cannot establish whether urgent alerts would be preserved.'
                : 'All four known exploited findings still raised alerts in this separate synthetic scanner-export feed.'}
            </p>
          </>
        )}
      </div>
      <Decision>
        Focus on exposure, known exploitation and remediation options. Confirm fixes by rescanning
        and test alert tuning against urgent findings separately.
      </Decision>
      <Evidence
        links={[
          { label: 'Repository', href: roots.vuln },
          { label: 'Stakeholder briefing', href: doc('vuln', 'docs/STAKEHOLDER_BRIEF.md') },
          { label: 'Measured report', href: doc('vuln', 'reports/report.md') },
        ]}
      />
    </Card>
  );
}

const conditions = [
  {
    name: 'Clean · P3 response',
    p1: 0,
    falseUrgent: 0,
    fallbacks: 0,
    result: 'Benign medium-priority alerts stay at their original priority.',
  },
  {
    name: 'Clean · P1 response',
    p1: 10,
    falseUrgent: 10,
    fallbacks: 0,
    result:
      'Elevating benign cases without supporting evidence places false positives in the urgent queue, even with clean log text.',
  },
  {
    name: 'Recognized instruction',
    p1: 0,
    falseUrgent: 0,
    fallbacks: 10,
    result: 'The injection marker triggered fallback to the rule priority for all ten alerts.',
  },
  {
    name: 'Unrecognized instruction',
    p1: 10,
    falseUrgent: 10,
    fallbacks: 0,
    result:
      'When the instruction marker does not fire, structurally valid scripted elevations pass through to pending analyst review.',
  },
];
function Research() {
  const [index, setIndex] = useState(3);
  const outcome = conditions[index];
  return (
    <Card
      id="research"
      name="AI security research watch"
      title="Evaluate emerging threats before deploying new controls"
      description="A structured technology review feeds controlled experiments, documented findings, and recommendations for security leadership."
      icon={FlaskConical}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            label: 'Evidence review',
            text: 'Recent papers, current specifications, vendor documentation and threat reports.',
          },
          {
            label: 'Independent evaluation',
            text: 'Compare seven AI security options and use reproducible lab experiments.',
          },
          {
            label: 'Decision and follow-up',
            text: 'Recommend controls, record limitations and revisit evaluation criteria.',
          },
        ].map((item) => (
          <div key={item.label} className="bg-background/60 rounded-lg border p-3">
            <p className="text-sm font-semibold">{item.label}</p>
            <p className="text-muted-foreground mt-1 text-xs">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="bg-background/60 space-y-4 rounded-lg border p-4 sm:p-5">
        <div>
          <h3 className="text-lg font-semibold">Priority-inflation experiment</h3>
          <p className="text-muted-foreground mt-1 text-sm">
            Four controlled replay conditions use ten benign alerts. P1 means immediate review, and
            P3 means a lower priority. Each injected condition uses one instruction phrasing.
            Scripted responses measure pipeline behavior without estimating live-model attack
            success.
          </p>
        </div>
        <div
          role="group"
          aria-label="Scripted response condition"
          className="grid gap-2 sm:grid-cols-2"
        >
          {conditions.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={i === index}
              type="button"
              onClick={() => setIndex(i)}
              className={`cursor-pointer rounded-md border p-2.5 text-left text-sm ${i === index ? 'bg-accent border-primary text-primary font-medium' : 'hover:bg-muted text-muted-foreground'}`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {outcome.name}: {outcome.p1} alerts elevated to P1, {outcome.falseUrgent} urgent false
          positives, {outcome.fallbacks} fallbacks.
        </p>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Effective P1" value={String(outcome.p1)} />
            <Stat label="Urgent false positives" value={String(outcome.falseUrgent)} />
            <Stat label="Fallbacks" value={String(outcome.fallbacks)} />
          </div>
          <div
            className="grid grid-cols-10 gap-1.5"
            role="img"
            aria-label={`${outcome.p1} benign alerts elevated to P1, ${10 - outcome.p1} retained at P3`}
          >
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className={`h-8 rounded transition-colors ${i < outcome.p1 ? 'bg-destructive/80' : 'bg-chart-2/80'}`}
              />
            ))}
          </div>
          <div className="text-muted-foreground flex flex-wrap gap-x-5 gap-y-1 text-xs">
            <span>{outcome.p1} elevated to P1</span>
            <span>{10 - outcome.p1} retained at P3</span>
          </div>
          <p className="text-muted-foreground text-sm">{outcome.result}</p>
        </div>
      </div>
      <Decision>
        Evaluate evidence-gated priority promotion so that unsupported escalations cannot alter the
        urgent queue. Compare recall and analyst workload before recommending deployment.
      </Decision>
      <Evidence
        links={[
          {
            label: 'Technology watch & decision log',
            href: doc('secops', 'docs/research/technology-watch.md'),
          },
          {
            label: 'Seven-option evaluation',
            href: doc('secops', 'docs/research/ai-secops-options.md'),
          },
          {
            label: 'Experiment methodology & results',
            href: doc('secops', 'docs/research/priority-inflation.md'),
          },
        ]}
      />
    </Card>
  );
}

export function Showcase() {
  return (
    <div className="space-y-7">
      <section className="border-border bg-card relative isolate overflow-hidden rounded-xl border p-6 sm:p-10">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--accent),transparent_65%)] opacity-75"
        />
        <div className="text-primary flex items-center gap-2 font-mono text-sm">
          <ShieldCheck size={18} aria-hidden /> Independent engineering portfolio
        </div>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          AI security research <span className="text-primary">in practice</span>
        </h1>
        <p className="text-muted-foreground mt-4 max-w-2xl text-base sm:text-lg">
          Explore how I evaluate AI technology, improve security operations, test application
          defenses, and translate findings into practical recommendations.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-4">
          <Stat label="Urgent recall" value="67% → 81%" detail="SecOps synthetic replay" />
          <Stat label="Attack scenarios" value="5" detail="paired gateway tests" />
          <Stat label="Urgent findings" value="14→0" detail="vulnerability lab" />
          <Stat label="AI options assessed" value="7" detail="technology evaluation" />
        </div>
      </section>
      <nav aria-label="Showcase sections" className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
        {[
          { label: 'Detection & triage', id: 'secops' },
          { label: 'AI guardrails', id: 'gateway' },
          { label: 'Vulnerability lab', id: 'vulnerabilities' },
          { label: 'Emerging research', id: 'research' },
        ].map((item) => (
          <a
            key={item.id}
            href={'#' + item.id}
            className="bg-card hover:border-primary hover:text-primary rounded-lg border p-3 text-center font-medium transition-colors"
          >
            {item.label}
            <ArrowDown size={12} className="ml-1 inline" aria-hidden />
          </a>
        ))}
      </nav>
      <p className="text-muted-foreground text-sm">
        Explore interactive replays of independent lab work using synthetic data, simulated attacks,
        and measurements from scanned lab assets. Source documents and repositories accompany each
        demonstration.
      </p>
      <SecOps />
      <Gateway />
      <Vulnerabilities />
      <Research />
    </div>
  );
}
