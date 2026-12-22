import type { Metadata } from 'next';
import { Showcase } from './showcase';

export const metadata: Metadata = {
  title: 'AI Security Research Showcase',
  description:
    'Explore AI-assisted security operations, application guardrails, vulnerability management, and emerging technology research through measured lab results.',
};

export default function AISecurityPage() {
  return <Showcase />;
}
