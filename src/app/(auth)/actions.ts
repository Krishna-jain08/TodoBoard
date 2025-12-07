"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createSupabaseServerActionClient, createSupabaseAdminClient } from "@/lib/supabase";
import type { ActionState } from "@/lib/form-state";

export async function signIn(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return {
      type: "error",
      message: "Email and password are required.",
    };
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { type: "error", message: error.message };
  }

  redirect("/dashboard");
}

export async function signUp(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return {
      type: "error",
      message: "Email and password are required.",
    };
  }

  if (password.length < 6) {
    return {
      type: "error",
      message: "Password must be at least 6 characters.",
    };
  }

  const supabase = await createSupabaseServerActionClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return { type: "error", message: error.message };
  }

  redirect("/dashboard");
}

export async function forgotPassword(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get("email")?.toString();

  if (!email) {
    return {
      type: "error",
      message: "Email is required.",
    };
  }

  const supabase = await createSupabaseServerActionClient();
  const origin = (await headers()).get("origin");

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/callback?next=/reset-password`,
  });

  if (error) {
    return { type: "error", message: error.message };
  }

  return {
    type: "success",
    message: "Check your email for the password reset link.",
  };
}

export async function resetPassword(
  _: ActionState,
  formData: FormData
): Promise<ActionState> {
  const email = formData.get("email")?.toString();
  const password = formData.get("password")?.toString();
  const confirmPassword = formData.get("confirmPassword")?.toString();

  if (!email || !password || !confirmPassword) {
    return {
      type: "error",
      message: "Email, password, and confirm password are required.",
    };
  }

  if (password !== confirmPassword) {
    return {
      type: "error",
      message: "Passwords do not match.",
    };
  }

  if (password.length < 6) {
    return {
      type: "error",
      message: "Password must be at least 6 characters.",
    };
  }

  const supabaseAdmin = await createSupabaseAdminClient();

  // Find user by email
  const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers();

  if (listError) {
    return { type: "error", message: "Failed to find user." };
  }

  const user = users.find((u) => u.email === email);

  if (!user) {
    return {
      type: "error",
      message: "User not found with that email.",
    };
  }

  const { error } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
    password: password,
  });

  if (error) {
    return { type: "error", message: error.message };
  }

  redirect("/login");
}




