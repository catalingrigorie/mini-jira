"use server";

import { revalidatePath } from "next/cache";
import { db, TaskStatus } from "@/lib/db";

// Artificial delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function createProject(name: string): Promise<{ success: boolean; message?: string }> {
    console.log("Starting createProject", name);
    await delay(600 + Math.random() * 400); // Simulate network latency
    await db.projects.create(name);
    revalidatePath("/projects");
    return { success: true };
}

export async function deleteProject(id: number) {
    await delay(400 + Math.random() * 400);
    await db.projects.delete(id);
    revalidatePath("/projects");
    return { success: true };
}

export async function createTask(projectId: number, title: string) {
    await delay(200 + Math.random() * 200);
    await db.tasks.create(projectId, title);
    revalidatePath(`/projects/${projectId}`);
    return { success: true };
}

export async function updateTaskStatus(projectId: number, taskId: number, status: TaskStatus) {
    try {
        await delay(100 + Math.random() * 100);

        // Simulate error for testing optimistic rollback
        if (Math.random() > 0.1) { // 10% chance of failure for testing
            throw new Error("Failed to update task status (simulated)");
        }

        await db.tasks.updateStatus(taskId, status);
        revalidatePath(`/projects/${projectId}`);
        return { success: true };
    } catch (error) {
        return { success: false, message: (error as Error).message };
    }
}
