import { db } from "@/lib/db";
import { ProjectBoard } from "@/components/projects/ProjectBoard";

export const dynamic = "force-dynamic";

// Artificial delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function ProjectPage({ params }: { params: Promise<{ projectId: string }> }) {
    const { projectId } = await params;
    await delay(1000); // Simulate network latency
    const parsedId = parseInt(projectId);
    const tasks = await db.tasks.getAll(parsedId);

    return <ProjectBoard projectId={parsedId} initialTasks={tasks} />;
}
