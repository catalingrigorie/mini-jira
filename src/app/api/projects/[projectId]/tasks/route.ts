import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  status: "todo" | "in-progress" | "done";
};

const tasksByProject: Record<string, Task[]> = {
  "1": [
    { id: 1, title: "Setup repo", status: "todo" },
    { id: 2, title: "Create layout", status: "in-progress" },
  ],
};

export async function GET(_req: Request, props: { params: Promise<{ projectId: string }> }) {
  const params = await props.params;
  return NextResponse.json(tasksByProject[params.projectId] ?? []);
}

export async function POST(req: Request, props: { params: Promise<{ projectId: string }> }) {
  const params = await props.params;
  const body = await req.json();

  const task = {
    id: Date.now(),
    title: body.title,
    status: "todo" as const,
  };

  tasksByProject[params.projectId] ??= [];
  tasksByProject[params.projectId].push(task);

  return NextResponse.json(task, { status: 201 });
}

export async function PATCH(req: Request, props: { params: Promise<{ projectId: string }> }) {
  const params = await props.params;
  const { taskId, status } = await req.json();

  const tasks = tasksByProject[params.projectId] ?? [];
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }

  task.status = status;

  return NextResponse.json(task);
}
