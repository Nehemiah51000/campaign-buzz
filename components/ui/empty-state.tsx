/**
 * Empty state: Buzzy, one sentence, and at most one action.
 * Used when a list has nothing in it yet, and as a placeholder while a
 * screen is being built.
 */
import type { ReactNode } from 'react';
import { Buzzy } from './buzzy';
import type { BuzzyPose } from './buzzy-poses';

interface EmptyStateProps {
  pose: BuzzyPose;
  title: string;
  body: string;
  action?: ReactNode;
}

export function EmptyState({ pose, title, body, action }: EmptyStateProps) {
  return (
    <section className="flex flex-col items-center gap-2 rounded-card border border-line bg-card p-6 text-center">
      <Buzzy pose={pose} size={120} />
      <h2 className="text-heading font-semibold">{title}</h2>
      <p className="text-body text-muted">{body}</p>
      {action}
    </section>
  );
}
