import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { AdminNav } from "@/components/admin/AdminNav";
import { logoutAction } from "./actions";
import { buttonSecondaryClass } from "@/components/admin/ui";

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-gray-900">Portfolio Admin</p>
            <p className="text-xs text-gray-500">{session.email}</p>
          </div>
          <form action={logoutAction}>
            <button type="submit" className={buttonSecondaryClass}>
              Log out
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-8 px-6 py-8">
        <aside className="w-56 shrink-0">
          <AdminNav />
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
