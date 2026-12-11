import type { Metadata } from 'next';
import { PlaygroundClient } from '@/components/PlaygroundClient';

export const metadata: Metadata = {
  title: 'Interactive Playground — Dirham Kit',
  description: 'Customize UAE Dirham components, formatting, and themes live with dirham-kit.',
};

export default function PlaygroundPage() {
  return <PlaygroundClient />;
}
