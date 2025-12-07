"use client";

import { useActionState } from "react";
import type { ActionState } from "@/lib/form-state";
import { SubmitButton } from "./submit-button";
import { FormMessage } from "./form-message";

type Props = {
    action: (_state: ActionState, formData: FormData) => Promise<ActionState>;
};

const initialState: ActionState = null;

export function ResetPasswordForm({ action }: Props) {
    const [state, formAction] = useActionState(action, initialState);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 space-y-2">
                <h1 className="text-2xl font-semibold text-slate-900">Set new password</h1>
                <p className="text-sm text-slate-500">
                    Enter your new password below
                </p>
            </div>
            <form className="space-y-4" action={formAction}>
                <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">
                        Email Address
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
                <div className="space-y-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-medium text-slate-700"
                    >
                        New Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        minLength={6}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-100"
                    />
                </div>
                <div className="space-y-2">
                    <label
                        htmlFor="confirmPassword"
                        className="text-sm font-medium text-slate-700"
                    >
                        Confirm Password
                    </label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        required
                        minLength={6}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-100"
                    />
                </div>
                <SubmitButton pendingLabel="Updating...">Set New Password</SubmitButton>
                <FormMessage state={state} />
            </form>
        </div>
    );
}
