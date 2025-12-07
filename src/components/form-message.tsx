import type { ActionState } from "@/lib/form-state";

export function FormMessage({ state }: { state: ActionState }) {
  if (!state) return null;

  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm ${
        state.type === "success"
          ? "border-blue-200 bg-blue-50 text-blue-800"
          : "border-rose-200 bg-rose-50 text-rose-700"
      }`}
    >
      {state.message}
    </div>
  );
}




