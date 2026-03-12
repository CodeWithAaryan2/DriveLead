import { cn } from "@/lib/utils";

export function LeadScoreBadge({ score }: { score: number }) {
  const color = score >= 70 ? "text-success bg-success/10" : score >= 40 ? "text-warning bg-warning/10" : "text-destructive bg-destructive/10";
  return (
    <span className={cn("inline-flex items-center justify-center h-7 w-7 rounded-full text-xs font-bold", color)}>
      {score}
    </span>
  );
}
