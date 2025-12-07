import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerComponentClient } from "@/lib/supabase";
import type { Todo } from "@/lib/database.types";
import { TodoList } from "@/components/todo-list";

type Search = { message?: string; error?: string };

const Banner = ({ type, text }: { type: "success" | "error"; text: string }) => (
  <div
    className={`rounded-xl border px-4 py-3 text-sm ${type === "success"
      ? "border-blue-200 bg-blue-50 text-blue-800"
      : "border-rose-200 bg-rose-50 text-rose-700"
      }`}
  >
    {text}
  </div>
);

export default async function DashboardPage(props: {
  searchParams: Promise<Search>;
}) {
  const searchParams = await props.searchParams;
  const supabase = await createSupabaseServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: todos } = await supabase
    .from("todos")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">Today's focus</p>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Dashboard
          </h1>
        </div>
        <Link
          href="/dashboard/new"
          className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-soft-lg hover:shadow-hover hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-[1.02]"
        >
          + Add todo
        </Link>
      </div>
      {/* Success/Error messages removed for cleaner UI */}

      {/* Card container for todo list */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft-lg border border-slate-200/50 p-6 sm:p-8">
        <TodoList todos={(todos as Todo[]) ?? []} />
      </div>
    </section>
  );
}




