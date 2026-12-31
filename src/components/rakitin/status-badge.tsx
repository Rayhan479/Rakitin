import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type GoalStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";

const STATUS_CONFIG: Record<
  GoalStatus,
  { label: string; className: string }
> = {
  NOT_STARTED: {
    label: "Belum Dimulai",
    className: "bg-surface-muted text-text-secondary border-border",
  },
  IN_PROGRESS: {
    label: "Berjalan",
    className: "bg-info-50 text-info-600 border-info-600/20",
  },
  COMPLETED: {
    label: "Selesai",
    className: "bg-primary-100 text-primary-700 border-primary-600/20",
  },
  ARCHIVED: {
    label: "Diarsipkan",
    className: "bg-surface-muted text-text-disabled border-border",
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: GoalStatus;
  className?: string;
}) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", config.className, className)}
    >
      {config.label}
    </Badge>
  );
}
