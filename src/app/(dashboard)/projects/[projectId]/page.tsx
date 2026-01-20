"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Task = {
    id: number;
    title: string;
    status: "todo" | "in-progress" | "done";
};

export default function ProjectPage() {
    const { projectId } = useParams();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [title, setTitle] = useState("");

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
        <section>
            <h1 className="text-2xl font-semibold mb-4">
                Project {projectId}
            </h1>

            <div className="mb-4 flex gap-2">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="New task"
                    className="flex-1 rounded border px-3 py-2"
                />
                <button
                    onClick={addTask}
                    className="rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Add
                </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {["todo", "in-progress", "done"].map((status) => (
                    <div key={status} className="rounded border bg-gray-50 p-3">
                        <h2 className="mb-2 font-medium capitalize">
                            {status.replace("-", " ")}
                        </h2>

                        <ul className="space-y-2">
                            {tasks
                                .filter((t) => t.status === status)
                                .map((t) => (
                                    <li
                                        key={t.id}
                                        className="rounded bg-white p-2 shadow-sm space-y-2"
                                    >
                                        <div>{t.title}</div>

                                        <div className="flex gap-2 text-sm">
                                            {t.status !== "todo" && (
                                                <button
                                                    onClick={() => updateStatus(t.id, "todo")}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Todo
                                                </button>
                                            )}

                                            {t.status !== "in-progress" && (
                                                <button
                                                    onClick={() => updateStatus(t.id, "in-progress")}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    In Progress
                                                </button>
                                            )}

                                            {t.status !== "done" && (
                                                <button
                                                    onClick={() => updateStatus(t.id, "done")}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    Done
                                                </button>
                                            )}
                                        </div>
                                    </li>
                                ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
