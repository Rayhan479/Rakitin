import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary-600 min-h-[44px]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-primary-foreground">
              R
            </span>
            <span>Rakitin</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/masuk"
              className={cn(buttonVariants({ variant: "ghost" }), "min-h-[44px]")}
            >
              Masuk
            </Link>
            <Link
              href="/daftar"
              className={cn(
                buttonVariants({ variant: "default" }),
                "min-h-[44px] bg-primary-600 hover:bg-primary-700 text-primary-foreground"
              )}
            >
              Daftar
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
