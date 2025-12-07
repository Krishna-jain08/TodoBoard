import { redirect } from "next/navigation";
import { createSupabaseServerComponentClient } from "@/lib/supabase";
import { TodoForm } from "@/components/todo-form";
import { createTodo } from "../actions";

export default async function NewTodoPage() {
  const supabase = await createSupabaseServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">New Todo</h1>
        <p className="mt-2 text-sm text-slate-500">
          Create a new todo item to track your tasks
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <TodoForm
          action={createTodo}
          buttonLabel="Create"
          cancelHref="/dashboard"
        />
      </div>
    </section>
  );
}

