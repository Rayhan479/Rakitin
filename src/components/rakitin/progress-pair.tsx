import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  variant = "savings",
  className,
}: {
  value: number;
  label: string;
  variant?: "savings" | "purchase";
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-text-secondary font-medium">{label}</span>
        <span className="tabular-nums font-semibold text-text-primary">
          {clamped}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-progress-track"
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            variant === "savings"
              ? "bg-progress-savings"
              : "bg-progress-purchase"
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressPair({
  savingsProgress,
  purchaseProgress,
  className,
}: {
  savingsProgress: number;
  purchaseProgress: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      <ProgressBar
        label="Progres Tabungan"
        value={savingsProgress}
        variant="savings"
      />
      <ProgressBar
        label="Progres Pembelian"
        value={purchaseProgress}
        variant="purchase"
      />
    </div>
  );
}
