import { redirect } from "next/navigation";
import { createSupabaseServerComponentClient } from "@/lib/supabase";
import { TodoForm } from "@/components/todo-form";
import { updateTodo } from "../../actions";

export default async function EditTodoPage(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const supabase = await createSupabaseServerComponentClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: todo } = await supabase
    .from("todos")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (!todo) {
    redirect("/dashboard?error=Todo%20not%20found");
  }

  const todoData = todo as { id: string; title: string; user_id: string; is_complete: boolean; created_at: string };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Edit Todo</h1>
        <p className="mt-2 text-sm text-slate-500">
          Update your todo item
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <TodoForm
          action={updateTodo}
          title={todo.title}
          date={todo.date}
          description={todo.description}
          category={todo.category}
          todoId={todo.id}
          buttonLabel="Update"
          cancelHref="/dashboard"
        />
      </div>
    </section>
  );
}
