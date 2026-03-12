import { type LeadSource } from "@/data/leads";
import { Facebook, Globe, Monitor, CalendarDays, Twitter } from "lucide-react";
import { cn } from "@/lib/utils";

const sourceConfig: Record<LeadSource, { icon: React.ElementType; color: string }> = {
  Facebook: { icon: Facebook, color: "text-[hsl(220,70%,50%)]" },
  Google: { icon: Globe, color: "text-[hsl(4,80%,50%)]" },
  Website: { icon: Monitor, color: "text-primary" },
  Event: { icon: CalendarDays, color: "text-success" },
  Twitter: { icon: Twitter, color: "text-info" },
};

export function SourceIcon({ source, showLabel = true }: { source: LeadSource; showLabel?: boolean }) {
  const config = sourceConfig[source];
  const Icon = config.icon;
  return (
    <span className="inline-flex items-center gap-1.5">
      <Icon className={cn("h-3.5 w-3.5", config.color)} />
      {showLabel && <span className="text-sm">{source}</span>}
    </span>
  );
}
