"use client";

import { useOptimistic, useTransition, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Task, TaskStatus } from "@/lib/db";
import { createTask, updateTaskStatus } from "@/app/actions";
import { toast } from "sonner";

type ProjectBoardProps = {
    projectId: number;
    initialTasks: Task[];
};

export function ProjectBoard({ projectId, initialTasks }: ProjectBoardProps) {
    const [optimisticTasks, setOptimisticTasks] = useOptimistic(
        initialTasks,
        (state: Task[], action: { type: "add" | "updateStatus"; payload: any }) => {
            if (action.type === "add") {
                return [...state, action.payload as Task];
            } else if (action.type === "updateStatus") {
                const { taskId, status } = action.payload;
                return state.map(t => t.id === taskId ? { ...t, status } : t);
            }
            return state;
        }
    );

    const [isPending, startTransition] = useTransition();
    const [createOpen, setCreateOpen] = useState(false);
    const [title, setTitle] = useState("");

    const handleCreateTask = async () => {
        if (!title.trim()) return;

        const newTaskTitle = title.trim();
        setTitle("");
        setCreateOpen(false);

        const tempTask: Task = {
            id: Date.now(),
            projectId,
            title: newTaskTitle,
            status: "todo"
        };

        startTransition(async () => {
            setOptimisticTasks({ type: "add", payload: tempTask });
            await createTask(projectId, newTaskTitle);
        });
    };

    const handleUpdateStatus = (taskId: number, status: TaskStatus) => {
        startTransition(async () => {
            setOptimisticTasks({ type: "updateStatus", payload: { taskId, status } });
            const result = await updateTaskStatus(projectId, taskId, status);
            if (!result.success) {
                toast.error(result.message);
            }
        });
    };

    return (
        <section className="flex flex-1 flex-col gap-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">Board</h1>
                    <p className="text-sm text-muted-foreground">
                        Project <span className="font-medium text-foreground">#{projectId}</span>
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
                                    disabled={isPending}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="secondary" onClick={() => setCreateOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleCreateTask}
                                    disabled={!title.trim() || isPending}
                                >
                                    Create
                                </Button>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid flex-1 gap-4 md:grid-cols-3">
                {(["todo", "in-progress", "done"] as const).map((status) => {
                    const items = optimisticTasks.filter((t) => t.status === status);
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
                                {items.length === 0 ? (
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
