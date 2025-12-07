"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { format } from "date-fns";
import { createSupabaseServerActionClient } from "@/lib/supabase";
import type { ActionState } from "@/lib/form-state";

const dashboardPath = "/dashboard";

const missingTitle: ActionState = {
  type: "error",
  message: "Give your todo a short, descriptive title.",
};

export async function createTodo(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = formData.get("title")?.toString().trim();
  const date = formData.get("date")?.toString() || null;
  const description = formData.get("description")?.toString().trim() || null;
  const category = formData.get("category")?.toString() as "work" | "study" | "personal" | "ideas" | "projects" | undefined;

  if (!title) return missingTitle;

  const supabase = await createSupabaseServerActionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { error } = await supabase.from("todos").insert({
    title,
    user_id: user.id,
    date: date,
    description: description,
    category: category || null,
    status: "pending",
  });

  if (error) {
    console.error("Error creating todo:", error);
    console.log("User ID:", user.id);
    return { type: "error", message: error.message };
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Todo%20added`);
}

export async function updateTodo(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const title = formData.get("title")?.toString().trim();
  const id = formData.get("id")?.toString();
  const date = formData.get("date")?.toString() || null;
  const description = formData.get("description")?.toString().trim() || null;
  const category = formData.get("category")?.toString() as "work" | "study" | "personal" | "ideas" | "projects" | undefined;
  const status = formData.get("status")?.toString() as "pending" | "completed" | undefined;

  if (!title) return missingTitle;
  if (!id) {
    return { type: "error", message: "Missing todo id." };
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase
    .from("todos")
    .update({
      title,
      date: date,
      description: description,
      category: category || null
    })
    .eq("id", id);

  if (error) {
    return { type: "error", message: error.message };
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Todo%20updated`);
}

export async function deleteTodo(formData: FormData) {
  const id = formData.get("id")?.toString();
  if (!id) {
    redirect(`${dashboardPath}?error=Missing%20todo%20id`);
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase.from("todos").delete().eq("id", id);

  if (error) {
    redirect(`${dashboardPath}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Todo%20deleted`);
}

export async function toggleTodo(formData: FormData) {
  const id = formData.get("id")?.toString();
  const next = formData.get("next")?.toString();

  if (!id || typeof next === "undefined") {
    redirect(`${dashboardPath}?error=Unable%20to%20update%20todo`);
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase
    .from("todos")
    .update({
      is_complete: next === "true",
      status: next === "true" ? "completed" : "pending"
    })
    .eq("id", id);

  if (error) {
    redirect(`${dashboardPath}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Todo%20updated`);
}

export async function copyTodo(formData: FormData) {
  const id = formData.get("id")?.toString();
  if (!id) {
    redirect(`${dashboardPath}?error=Missing%20todo%20id`);
  }

  const supabase = await createSupabaseServerActionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch the original todo
  const { data: originalTodo, error: fetchError } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (fetchError || !originalTodo) {
    redirect(`${dashboardPath}?error=Todo%20not%20found`);
  }

  // Create a copy
  const { error: insertError } = await supabase.from("todos").insert({
    title: `${originalTodo.title} (Copy)`,
    user_id: user.id,
    date: originalTodo.date,
    description: originalTodo.description,
    category: originalTodo.category,
    status: originalTodo.status || "pending",
    is_complete: false,
  });

  if (insertError) {
    redirect(`${dashboardPath}?error=${encodeURIComponent(insertError.message)}`);
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Todo%20copied`);
}

export async function deleteMultipleTodos(formData: FormData) {
  const idsString = formData.get("ids")?.toString();
  if (!idsString) {
    redirect(`${dashboardPath}?error=No%20todos%20selected`);
  }

  const ids = JSON.parse(idsString) as string[];
  if (!ids.length) {
    redirect(`${dashboardPath}?error=No%20todos%20selected`);
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase.from("todos").delete().in("id", ids);

  if (error) {
    redirect(`${dashboardPath}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=${ids.length}%20todos%20deleted`);
}

export async function addToCalendar(formData: FormData) {
  const id = formData.get("id")?.toString();
  if (!id) {
    redirect(`${dashboardPath}?error=Missing%20todo%20id`);
  }

  const supabase = await createSupabaseServerActionClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/login");
  }

  if (!session.provider_token) {
    redirect(`${dashboardPath}?error=Please%20sign%20in%20with%20Google%20again%20to%20enable%20calendar%20sync`);
  }

  const { data: todo } = await supabase
    .from("todos")
    .select("*")
    .eq("id", id)
    .single();

  if (!todo) {
    redirect(`${dashboardPath}?error=Todo%20not%20found`);
  }

  try {
    const { createGoogleCalendarEvent } = await import("@/lib/google-calendar");

    // Construct event
    const event = {
      summary: todo.title,
      description: todo.description || "",
      start: {
        date: todo.date ? format(new Date(todo.date), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"),
      },
      end: {
        date: todo.date ? format(new Date(todo.date), "yyyy-MM-dd") : format(new Date(), "yyyy-MM-dd"),
      },
    };

    await createGoogleCalendarEvent(session.provider_token, event);

  } catch (error: any) {
    console.error("Calendar sync error:", error);
    redirect(`${dashboardPath}?error=Failed%20to%20add%20to%20calendar:%20${encodeURIComponent(error.message)}`);
  }

  revalidatePath(dashboardPath);
  redirect(`${dashboardPath}?message=Added%20to%20Google%20Calendar`);
}

export async function signOut() {
  const supabase = await createSupabaseServerActionClient();
  await supabase.auth.signOut();
  redirect("/login");
}
