"use client"; // React only

import { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`w-full max-w-md rounded-lg bg-white p-8 shadow ${className}`}
    >
      {children}
    </div>
  );
}
