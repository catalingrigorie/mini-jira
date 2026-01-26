import { cookies } from "next/headers";
import { DashboardShell } from "@/components/app/DashboardShell";

export default async function DashboardLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  return (
    <DashboardShell userEmail={session}>
      {children}
      {modal}
    </DashboardShell>
  );
}
