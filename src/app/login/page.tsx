"use client";

import { useState } from "react";
import { login } from "@/app/auth-actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);

  const handleLogin = async () => {
    if (email) {
      setIsPending(true);
      await login(email);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-4">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_1px_1px,color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_0)_0_0/24px_24px]" />

      <Card className="relative w-full max-w-sm shadow-sm">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use any email to enter your workspace.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="text-sm font-medium">Email</div>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              disabled={isPending}
            />
          </div>

          <Button className="w-full" onClick={handleLogin} disabled={!email || isPending}>
            {isPending ? "Signing in..." : "Continue"}
          </Button>

          <p className="text-xs text-muted-foreground">
            This is a demo auth flow.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
