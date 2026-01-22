import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-4">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_1px_1px,color-mix(in_oklab,var(--foreground)_10%,transparent)_1px,transparent_0)_0_0/28px_28px]" />

      <Card className="relative w-full max-w-lg shadow-sm">
        <CardHeader>
          <CardTitle className="text-3xl">Mini Jira</CardTitle>
          <CardDescription>
            A lightweight Jira-style tracker: projects, issues, and a simple board.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Button asChild className="flex-1">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild variant="secondary" className="flex-1">
            <Link href="/projects">Open projects</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
