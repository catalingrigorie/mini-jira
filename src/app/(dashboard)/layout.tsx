import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 bg-white border-r p-4">
        <h2 className="text-xl font-semibold mb-6">Mini Jira</h2>

        <nav>
          <ul className="space-y-2">
            <li>
              <Link
                href="/projects"
                className="block rounded px-3 py-2 hover:bg-gray-100"
              >
                Projects
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
