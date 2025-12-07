"use server";

import { createSupabaseServerActionClient, createSupabaseAdminClient } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function deleteUserAccount() {
    const supabase = await createSupabaseServerActionClient();

    // 1. Get the current user session
    const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
        return { success: false, error: "Unauthorized" };
    }

    // 2. Initialize Admin Client
    // WARNING: This client uses the SERVICE_ROLE_KEY and has full access.
    const adminAuthClient = await createSupabaseAdminClient();

    // 2.1 Delete user's data (todos) to satisfy Foreign Key constraints
    // Note: Ideally, the database should have ON DELETE CASCADE, but this is a safe fallback.
    const { error: dataError } = await adminAuthClient
        .from("todos")
        .delete()
        .eq("user_id", user.id);

    if (dataError) {
        console.error("Error deleting user data:", dataError);
        // We continue anyway, as the user might not have data or the error might be non-blocking. 
        // But if FK constraint is strict, the next step will fail anyway.
    }

    // 3. Delete the user
    const { error: deleteError } = await adminAuthClient.auth.admin.deleteUser(
        user.id
    );

    if (deleteError) {
        console.error("Error deleting user:", deleteError);
        return { success: false, error: `Failed to delete account: ${deleteError.message}` };
    }

    return { success: true };
}
