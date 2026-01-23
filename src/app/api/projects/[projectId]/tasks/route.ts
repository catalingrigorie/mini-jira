import { NextResponse } from "next/server";

type Task = {
  id: number;
  title: string;
  status: "todo" | "in-progress" | "done";
};

// Artificial delay helper
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate realistic Jira-like dummy tasks
const generateTasks = (projectId: string): Task[] => {
  const taskTemplates: Record<string, string[][]> = {
    "1": [
      ["Setup repository and CI/CD pipeline", "todo"],
      ["Design component library structure", "in-progress"],
      ["Implement authentication flow", "in-progress"],
      ["Create project dashboard layout", "done"],
      ["Add shadcn/ui components", "done"],
      ["Build kanban board view", "in-progress"],
      ["Implement issue creation dialog", "todo"],
      ["Add user profile dropdown", "todo"],
      ["Write API route handlers", "done"],
      ["Add loading states and skeletons", "in-progress"],
      ["Implement search and filters", "todo"],
      ["Add dark mode support", "todo"],
    ],
    "2": [
      ["Migrate legacy database schema", "in-progress"],
      ["Update API documentation", "todo"],
      ["Refactor authentication middleware", "done"],
      ["Add rate limiting", "todo"],
      ["Implement audit logging", "in-progress"],
      ["Create admin dashboard", "todo"],
      ["Add export functionality", "done"],
    ],
    "3": [
      ["Design new mobile UI mockups", "done"],
      ["Implement navigation drawer", "in-progress"],
      ["Add swipe gestures", "todo"],
      ["Optimize images for mobile", "in-progress"],
      ["Test on iOS devices", "todo"],
      ["Test on Android devices", "todo"],
      ["Fix touch target sizes", "done"],
      ["Add haptic feedback", "todo"],
      ["Implement pull-to-refresh", "in-progress"],
      ["Optimize bundle size", "todo"],
    ],
    "4": [
      ["Create landing page design", "done"],
      ["Implement hero section", "done"],
      ["Add pricing table component", "in-progress"],
      ["Build contact form", "todo"],
      ["Integrate analytics tracking", "todo"],
      ["Add SEO meta tags", "in-progress"],
      ["Optimize page load speed", "todo"],
      ["Add A/B testing setup", "todo"],
    ],
    "5": [
      ["Plan migration strategy", "done"],
      ["Create backup procedures", "done"],
      ["Migrate user data", "in-progress"],
      ["Update API endpoints", "in-progress"],
      ["Test data integrity", "todo"],
      ["Update client SDKs", "todo"],
      ["Monitor error rates", "in-progress"],
      ["Document breaking changes", "done"],
    ],
    "6": [
      ["Design customer dashboard", "done"],
      ["Implement login portal", "in-progress"],
      ["Add subscription management", "todo"],
      ["Create support ticket system", "todo"],
      ["Build notification center", "in-progress"],
      ["Add payment integration", "todo"],
      ["Implement two-factor auth", "done"],
    ],
    "7": [
      ["Set up data collection pipeline", "done"],
      ["Create real-time charts", "in-progress"],
      ["Add custom report builder", "todo"],
      ["Implement data export", "in-progress"],
      ["Add alerting system", "todo"],
      ["Create dashboard templates", "todo"],
      ["Optimize query performance", "in-progress"],
    ],
    "8": [
      ["Review authentication flows", "done"],
      ["Audit API endpoints", "in-progress"],
      ["Check for SQL injection vulnerabilities", "todo"],
      ["Review third-party dependencies", "in-progress"],
      ["Implement security headers", "done"],
      ["Add rate limiting", "todo"],
      ["Create security documentation", "todo"],
      ["Run penetration testing", "in-progress"],
    ],
  };

  const templates = taskTemplates[projectId] || [
    ["Review project requirements", "todo"],
    ["Set up development environment", "done"],
    ["Create initial wireframes", "in-progress"],
    ["Implement core features", "todo"],
    ["Write unit tests", "todo"],
    ["Deploy to staging", "todo"],
  ];

  return templates.map(([title, status], idx) => ({
    id: parseInt(projectId) * 1000 + idx + 1,
    title,
    status: status as Task["status"],
  }));
};

const tasksByProject: Record<string, Task[]> = {};

// Initialize tasks for all projects
for (let i = 1; i <= 8; i++) {
  tasksByProject[String(i)] = generateTasks(String(i));
}

export async function GET(_req: Request, props: { params: Promise<{ projectId: string }> }) {
  // Simulate network latency (1000-1500ms)
  await delay(1000 + Math.random() * 500);
  const params = await props.params;
  return NextResponse.json(tasksByProject[params.projectId] ?? []);
}

export async function POST(req: Request, props: { params: Promise<{ projectId: string }> }) {
  // Simulate network latency (600-1000ms)
  await delay(600 + Math.random() * 400);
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
  // Simulate network latency (400-800ms)
  await delay(400 + Math.random() * 400);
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
