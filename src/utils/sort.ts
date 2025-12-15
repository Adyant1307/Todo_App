// sort.ts
import { Task } from '../types';

const priorityWeight = (p: Task['priority']) => (p === 'high' ? 3 : p === 'medium' ? 2 : 1);

/**
 * Score calculation:
 * - Base = priorityWeight * 1000
 * - If has deadline: add (100000 - timeUntilDeadlineInHours) scaled → sooner deadlines increase score
 * - If scheduledAt soon: add (50000 - timeUntilScheduledHours)
 * - Completed: subtract big number to push to bottom
 *
 * Then sort descending (higher score first).
 */
export function sortTasksByMix(tasks: Task[]) {
  const now = Date.now();
  const scoreFor = (t: Task) => {
    let score = priorityWeight(t.priority) * 1000;
    if (t.deadline) {
      const hoursLeft = Math.max(0, (t.deadline - now) / (1000 * 60 * 60));
      score += Math.max(0, 100000 - hoursLeft);
    }
    if (t.scheduledAt) {
      const hoursToScheduled = Math.max(0, (t.scheduledAt - now) / (1000 * 60 * 60));
      score += Math.max(0, 50000 - hoursToScheduled);
    }
    if (t.completed) score -= 10000000; // push completed to bottom
    return score;
  };

  return [...tasks].sort((a, b) => scoreFor(b) - scoreFor(a));
}
