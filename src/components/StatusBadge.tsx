import { type LeadStatus } from "@/data/leads";
import { cn } from "@/lib/utils";

const statusConfig: Record<LeadStatus, { bg: string; text: string; dot: string }> = {
  New: { bg: "bg-status-new/10", text: "text-status-new", dot: "bg-status-new" },
  Contacted: { bg: "bg-status-contacted/10", text: "text-status-contacted", dot: "bg-status-contacted" },
  Interested: { bg: "bg-status-interested/10", text: "text-status-interested", dot: "bg-status-interested" },
  "Not Interested": { bg: "bg-status-not-interested/10", text: "text-status-not-interested", dot: "bg-status-not-interested" },
};

export function StatusBadge({ status, className }: { status: LeadStatus; className?: string }) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", config.bg, config.text, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {status}
    </span>
  );
}
