import { NextResponse } from "next/server";

type Project = { id: number; name: string };

let projects: Project[] = [
  { id: 1, name: "Mini Jira" },
  { id: 2, name: "Internal Tool" },
];

export async function GET() {
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const data = await req.json();
  const newProject = {
    id: projects.length + 1,
    name: data.name,
  };
  projects.push(newProject);
  return NextResponse.json(newProject, { status: 201 });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  projects = projects.filter((p) => p.id !== id);
  return NextResponse.json({ success: true });
}
