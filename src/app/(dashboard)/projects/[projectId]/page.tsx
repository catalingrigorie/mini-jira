"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Task = {
    id: number;
    title: string;
    status: "todo" | "in-progress" | "done";
};

export default function ProjectPage() {
    const { projectId } = useParams();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState("");
    const [createOpen, setCreateOpen] = useState(false);

    useEffect(() => {
        fetch(`/api/projects/${projectId}/tasks`)
            .then((res) => res.json())
            .then(setTasks);
    }, [projectId]);

    const addTask = async () => {
        const res = await fetch(`/api/projects/${projectId}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title }),
        });

        const task = await res.json();
        setTasks((prev) => [...prev, task]);
        setTitle("");
        setCreateOpen(false);
    };

    const updateStatus = async (taskId: number, status: Task["status"]) => {
        const res = await fetch(`/api/projects/${projectId}/tasks`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ taskId, status }),
        });

        const updated = await res.json();

        setTasks((prev) =>
            prev.map((t) => (t.id === updated.id ? updated : t))
        );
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
                                <Button onClick={() => title.trim() && addTask()} disabled={!title.trim()}>
                                    Create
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
                                {items.map((t) => (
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
                                                    onClick={() => updateStatus(t.id, "todo")}
                                                >
                                                    Todo
                                                </Button>
                                            )}
                                            {t.status !== "in-progress" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                    onClick={() => updateStatus(t.id, "in-progress")}
                                                >
                                                    In progress
                                                </Button>
                                            )}
                                            {t.status !== "done" && (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 px-2 text-xs"
                                                    onClick={() => updateStatus(t.id, "done")}
                                                >
                                                    Done
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                ))
                                }
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}
