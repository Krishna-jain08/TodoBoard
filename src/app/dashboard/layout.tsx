import { redirect } from "next/navigation";
import { createSupabaseServerComponentClient } from "@/lib/supabase";
import { signOut } from "./actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createSupabaseServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen relative">
      <nav className="glass-effect border-b border-slate-200/50 shadow-soft sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              TodoBoard
            </h1>
            <div className="flex items-center gap-4">
              <a
                href="/dashboard/settings"
                className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200"
              >
                Settings
              </a>
              <form action={signOut}>
                <button
                  type="submit"
                  className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-200"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        {children}
      </main>
    </div>
  );
}




