"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ProjectList } from "@/components/ProjectList";
import { useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";

type Project = { id: number; name: string };

export default function ProjectsPage() {
  const queryClient = useQueryClient();
  const [newName, setNewName] = useState("");

  // Fetch projects
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await fetch("/api/projects");
      return res.json();
    },
  });

  // Add project
  const addMutation = useMutation({
    mutationFn: async (name: string) => {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries(["projects"]),
  });

  // Delete project
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await fetch("/api/projects", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    },
    onSuccess: () => queryClient.invalidateQueries(["projects"]),
  });

  return (
    <ProtectedRoute>
      <section>
        <h1 className="text-2xl font-semibold mb-4">Projects</h1>

        <div className="mb-4 flex gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New project name"
            className="rounded border px-3 py-2 flex-1 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={() => {
              addMutation.mutate(newName);
              setNewName("");
            }}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <ProjectList
            projects={projects}
            onDelete={(id) => deleteMutation.mutate(id)}
          />
        )}
      </section>
    </ProtectedRoute>
  );
}
