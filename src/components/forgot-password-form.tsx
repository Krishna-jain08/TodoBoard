"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { ActionState } from "@/lib/form-state";
import { SubmitButton } from "./submit-button";
import { FormMessage } from "./form-message";

type Props = {
    action: (_state: ActionState, formData: FormData) => Promise<ActionState>;
};

const initialState: ActionState = null;

export function ForgotPasswordForm({ action }: Props) {
    const [state, formAction] = useActionState(action, initialState);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 space-y-2">
                <h1 className="text-2xl font-semibold text-slate-900">Reset password</h1>
                <p className="text-sm text-slate-500">
                    Enter your email to receive a password reset link
                </p>
            </div>
            <form className="space-y-4" action={formAction}>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">
                        Email address
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-100"
                    />
                </div>
                <SubmitButton pendingLabel="Sending...">Send reset link</SubmitButton>
                <FormMessage state={state} />
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
                Remember your password?{" "}
                <Link className="font-semibold text-blue-600" href="/login">
                    Sign in
                </Link>
            </p>
        </div>
    );
}
