"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Target, History, Settings, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/beranda", label: "Beranda", icon: Home },
  { href: "/tujuan", label: "Tujuan", icon: Target },
  { href: "/riwayat", label: "Riwayat", icon: History },
  { href: "/pengaturan", label: "Pengaturan", icon: Settings },
];

export function AppShell({
  children,
  userName = "Pengguna",
}: {
  children: React.ReactNode;
  userName?: string;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Desktop Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-8">
            <Link
              href="/beranda"
              className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary-600 min-h-[44px]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold text-primary-foreground">
                R
              </span>
              <span>Rakitin</span>
            </Link>

            <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors min-h-[44px]",
                      isActive
                        ? "bg-primary-50 text-primary-700"
                        : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                    )}
                  >
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/tujuan/baru"
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden sm:inline-flex min-h-[44px] bg-primary-600 hover:bg-primary-700 text-primary-foreground"
              )}
            >
              <Plus className="h-4 w-4 mr-1.5" aria-hidden="true" />
              Buat Tujuan
            </Link>
            <Link
              href="/pengaturan"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1.5 text-sm font-medium text-text-primary hover:bg-border/50 min-h-[44px]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700">
                {userName.charAt(0).toUpperCase()}
              </span>
              <span className="hidden sm:inline max-w-[120px] truncate">
                {userName}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 md:pb-10">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-surface md:hidden"
      >
        <div className="grid grid-cols-4 h-16">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-xs font-medium min-h-[44px] transition-colors",
                  isActive
                    ? "text-primary-600"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
