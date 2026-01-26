import { db } from "@/lib/db";
import { ProjectList } from "@/components/projects/ProjectList";

export const dynamic = "force-dynamic";

// Artificial delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default async function ProjectsPage() {
  await delay(1000); // Simulate network latency
  const projects = await db.projects.getAll();

  return (
    <section className="space-y-6">
      <ProjectList initialProjects={projects} />
    </section>
  );
}
