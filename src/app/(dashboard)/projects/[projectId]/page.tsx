"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type Task = {
    id: number;
    title: string;
    status: "todo" | "in-progress" | "done";
};

export default function ProjectPage() {
    const { projectId } = useParams();
    const queryClient = useQueryClient();
    const [title, setTitle] = useState("");
    const [createOpen, setCreateOpen] = useState(false);

    // Fetch tasks using React Query
    const { data: tasks = [], isLoading } = useQuery<Task[]>({
        queryKey: ["projects", projectId, "tasks"],
        queryFn: async () => {
            const res = await fetch(`/api/projects/${projectId}/tasks`);
            return res.json();
        },
    });

    // Create task mutation with optimistic update
    const createTaskMutation = useMutation({
        mutationFn: async (title: string) => {
            const res = await fetch(`/api/projects/${projectId}/tasks`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title }),
            });
            return res.json();
        },
        // Optimistic update: add task immediately to UI
        onMutate: async (title: string) => {
            // Cancel any outgoing refetches
            await queryClient.cancelQueries({ queryKey: ["projects", projectId, "tasks"] });

            // Snapshot the previous value for rollback
            const previousTasks = queryClient.getQueryData<Task[]>(["projects", projectId, "tasks"]);

            // Optimistically update the cache
            const optimisticTask: Task = {
                id: Date.now(), // Temporary ID
                title,
                status: "todo",
            };

            queryClient.setQueryData<Task[]>(["projects", projectId, "tasks"], (old = []) => [
                ...old,
                optimisticTask,
            ]);

            // Close dialog and clear input immediately
            setTitle("");
            setCreateOpen(false);

            // Return context with previous value for rollback
            return { previousTasks };
        },
        // If mutation fails, rollback to previous value
        onError: (_err, _title, context) => {
            if (context?.previousTasks) {
                queryClient.setQueryData(["projects", projectId, "tasks"], context.previousTasks);
            }
        },
        // Always refetch after error or success to ensure consistency
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["projects", projectId, "tasks"] });
        },
    });

    // Update task status mutation with optimistic update
    const updateStatusMutation = useMutation({
        mutationFn: async ({ taskId, status }: { taskId: number; status: Task["status"] }) => {
            const res = await fetch(`/api/projects/${projectId}/tasks`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ taskId, status }),
            });
            return res.json();
        },
        // Optimistic update: move task immediately in UI
        onMutate: async ({ taskId, status }) => {
            // Cancel any outgoing refetches
            await queryClient.cancelQueries({ queryKey: ["projects", projectId, "tasks"] });

            // Snapshot the previous value for rollback
            const previousTasks = queryClient.getQueryData<Task[]>(["projects", projectId, "tasks"]);

            // Optimistically update the cache
            queryClient.setQueryData<Task[]>(["projects", projectId, "tasks"], (old = []) =>
                old.map((task) => (task.id === taskId ? { ...task, status } : task))
            );

            // Return context with previous value for rollback
            return { previousTasks };
        },
        // If mutation fails, rollback to previous value
        onError: (_err, _variables, context) => {
            if (context?.previousTasks) {
                queryClient.setQueryData(["projects", projectId, "tasks"], context.previousTasks);
            }
        },
        // Always refetch after error or success to ensure consistency
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["projects", projectId, "tasks"] });
        },
    });

    const handleCreateTask = () => {
        if (title.trim()) {
            createTaskMutation.mutate(title.trim());
        }
    };

    const handleUpdateStatus = (taskId: number, status: Task["status"]) => {
        updateStatusMutation.mutate({ taskId, status });
    };

    return (
        <section className="flex flex-1 flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Board</h1>
                    <p className="text-sm text-muted-foreground">
                        Project <span className="font-medium text-foreground">#{String(projectId)}</span>
                    </p>
                </div>

                <Dialog open={createOpen} onOpenChange={setCreateOpen}>
                    <DialogTrigger asChild>
                        <Button>Create issue</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Create issue</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-3">
                            <div className="space-y-2">
                                <div className="text-sm font-medium">Title</div>
                                <Input
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Fix login redirect"
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="secondary" onClick={() => setCreateOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleCreateTask}
                                    disabled={!title.trim() || createTaskMutation.isPending}
                                >
                                    {createTaskMutation.isPending ? "Creating..." : "Create"}
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid flex-1 gap-4 md:grid-cols-3">
                {(["todo", "in-progress", "done"] as const).map((status) => {
                    const items = tasks.filter((t) => t.status === status);
                    const label = status.replace("-", " ");
                    return (
                        <Card key={status} className="flex h-full flex-col bg-muted/30">
                            <CardHeader className="pb-3">
                                <CardTitle className="flex items-center justify-between text-sm font-semibold capitalize">
                                    <span>{label}</span>
                                    <Badge variant="secondary">{items.length}</Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-2 overflow-auto">
                                {isLoading ? (
                                    <>
                                        <Skeleton className="h-20 w-full" />
                                        <Skeleton className="h-20 w-full" />
                                        <Skeleton className="h-20 w-full" />
                                    </>
                                ) : items.length === 0 ? (
                                    <div className="rounded-md border border-dashed bg-background p-4 text-sm text-muted-foreground">
                                        No issues.
                                    </div>
                                ) : (
                                    items.map((t) => (
                                        <div
                                        key={t.id}
                                        className={cn(
                                            "rounded-md border bg-background p-3 shadow-sm",
                                            "hover:border-foreground/20"
                                        )}
                                    >
                                        <div className="text-sm font-medium">{t.title}</div>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {t.status !== "todo" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                    onClick={() => handleUpdateStatus(t.id, "todo")}
                                                >
                                                    Todo
                                                </Button>
                                            )}
                                            {t.status !== "in-progress" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                    onClick={() => handleUpdateStatus(t.id, "in-progress")}
                                                >
                                                    In progress
                                                </Button>
                                            )}
                                            {t.status !== "done" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                    onClick={() => handleUpdateStatus(t.id, "done")}
                                                >
                                                    Done
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
