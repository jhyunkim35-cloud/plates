"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell, Home, ChefHat, Refrigerator, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", icon: Home, label: "오늘" },
  { href: "/workout", icon: Dumbbell, label: "운동" },
  { href: "/meals", icon: ChefHat, label: "식단" },
  { href: "/pantry", icon: Refrigerator, label: "재료" },
  { href: "/prices", icon: Tag, label: "가격" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-stretch justify-around pb-safe">
        {TABS.map((tab) => {
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-1 flex-col items-center gap-1 py-3 transition-colors",
                active ? "text-text" : "text-text-muted"
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5",
                  active && "text-accent-lift"
                )}
                strokeWidth={active ? 2.5 : 2}
              />
              <span
                className={cn(
                  "text-[10px] font-medium tracking-wide uppercase",
                  active && "text-text"
                )}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
