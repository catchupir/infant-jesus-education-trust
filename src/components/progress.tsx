import { formatINR, formatINRShort } from "@/lib/content";

export function ProgressBar({
  raised,
  goal,
  note,
}: {
  raised: number;
  goal: number;
  note?: string;
}) {
  const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span className="font-semibold text-primary">
          {formatINRShort(raised)} <span className="font-normal text-muted-foreground">raised so far</span>
        </span>
        <span className="text-muted-foreground">
          Goal <span className="font-semibold text-foreground">{formatINRShort(goal)}</span>
        </span>
      </div>
      <div className="progress-track mt-2" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-1.5 text-xs text-muted-foreground">
        {pct}% of goal{note ? ` · ${note}` : ""}
      </div>
      <div className="sr-only">{formatINR(raised)} raised of {formatINR(goal)}</div>
    </div>
  );
}
