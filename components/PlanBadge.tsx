import type { Plan } from "@/lib/types";

export function PlanBadge({ plan }: { plan: Plan }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-200">
      {plan}
    </span>
  );
}
