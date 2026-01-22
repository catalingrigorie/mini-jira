"use client";

import { ReactNode, useState } from "react";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AppSidebar } from "@/components/app/AppSidebar";
import { AppTopbar } from "@/components/app/AppTopbar";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <div className="hidden md:fixed md:inset-y-0 md:flex md:w-72 md:flex-col md:border-r md:bg-background">
          <AppSidebar className="h-full" />
        </div>

        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="w-72 p-0">
            <AppSidebar className="h-full" />
            <Separator />
          </SheetContent>
        </Sheet>

        <div className="flex min-h-screen flex-col md:pl-72">
          <AppTopbar onOpenSidebar={() => setSidebarOpen(true)} />
          <main className="mx-auto flex w-full flex-1 flex-col p-6">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

