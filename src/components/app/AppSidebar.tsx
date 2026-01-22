"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ListTodo } from "lucide-react";

import { cn } from "@/lib/utils";

const nav = [
  { href: "/projects", label: "Projects", icon: LayoutGrid },
];

export function AppSidebar({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={cn("flex h-full flex-col gap-4", className)}>
      <div className="px-2 pt-2">
        <Link href="/projects" className="flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-accent">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ListTodo className="size-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Mini Jira</div>
            <div className="text-xs text-muted-foreground">Work management</div>
          </div>
        </Link>
      </div>

      <nav className="grid gap-1 px-2">
        {nav.map((item) => {
          const active = pathname === item.href || pathname?.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent",
                active && "bg-accent font-medium"
              )}
            >
              <Icon className="size-4 text-muted-foreground" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

