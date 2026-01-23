import { NextResponse } from "next/server";

type Project = { id: number; name: string };

let projects: Project[] = [
  { id: 1, name: "Mini Jira" },
  { id: 2, name: "Internal Tool" },
  { id: 3, name: "Mobile App Redesign" },
  { id: 4, name: "Marketing Website" },
  { id: 5, name: "API Migration" },
  { id: 6, name: "Customer Portal" },
  { id: 7, name: "Analytics Dashboard" },
  { id: 8, name: "Security Audit" },
];

// Artificial delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET() {
  // Simulate network latency (800-1200ms)
  await delay(800 + Math.random() * 400);
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  // Simulate network latency (600-1000ms)
  await delay(600 + Math.random() * 400);
  const data = await req.json();
  const newProject = {
    id: projects.length + 1,
    name: data.name,
  };
  projects.push(newProject);
  return NextResponse.json(newProject, { status: 201 });
}

export async function DELETE(req: Request) {
  // Simulate network latency (400-800ms)
  await delay(400 + Math.random() * 400);
  const { id } = await req.json();
  projects = projects.filter((p) => p.id !== id);
  return NextResponse.json({ success: true });
}
