import Link from "next/link";
import { Card } from "@/components/Card";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="text-center">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Welcome to Mini Jira
        </h1>
        <p className="mb-6 text-gray-600">
          Organize projects and tasks efficiently.
        </p>

        <div className="space-y-3">
          <Link
            href="/login"
            className="block w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            href="/projects"
            className="block w-full rounded border px-4 py-2 text-center hover:bg-gray-100"
          >
            View Projects
          </Link>
        </div>
      </Card>
    </main>
  );
}
