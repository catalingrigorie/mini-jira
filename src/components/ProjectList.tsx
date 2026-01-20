"use client";

import Link from "next/link";

type Project = { id: number; name: string };

export function ProjectList({
  projects,
  onDelete,
}: {
  projects: Project[];
  onDelete?: (id: number) => void;
}) {
  return (
    <ul className="grid gap-3">
      {projects.map((p) => (
        <li
          key={p.id}
          className="flex justify-between rounded border bg-white p-4 hover:shadow-sm"
        >
          <Link href={`/projects/${p.id}`} className="font-medium">
            {p.name}
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete(p.id)}
              className="rounded bg-red-500 px-2 py-1 text-white hover:bg-red-600"
            >
              Delete
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
