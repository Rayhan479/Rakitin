import { cn } from "@/lib/utils";

export function formatRupiah(amount: number): string {
  const abs = Math.abs(Math.round(amount));
  const formatted = new Intl.NumberFormat("id-ID", {
    maximumFractionDigits: 0,
  }).format(abs);
  return amount < 0 ? `-Rp${formatted}` : `Rp${formatted}`;
}

export function MoneyText({
  amount,
  variant = "default",
  className,
}: {
  amount: number;
  variant?: "default" | "danger" | "success" | "muted";
  className?: string;
}) {
  const variantClasses = {
    default: "text-text-primary",
    danger: "text-danger-600",
    success: "text-success-600",
    muted: "text-text-secondary",
  };

  return (
    <span className={cn("tabular-nums font-medium", variantClasses[variant], className)}>
      {formatRupiah(amount)}
    </span>
  );
}
