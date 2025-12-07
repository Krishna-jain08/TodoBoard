"use client";

import * as React from "react";
import { useActionState } from "react";
import Link from "next/link";
import type { ActionState } from "@/lib/form-state";
import { SubmitButton } from "./submit-button";
import { FormMessage } from "./form-message";

type Props = {
  action: (_state: ActionState, formData: FormData) => Promise<ActionState>;
  title: string;
  description: string;
  buttonLabel: string;
  alternateLink: {
    href: string;
    label: string;
  };
};

const initialState: ActionState = null;

export function AuthForm({
  action,
  title,
  description,
  buttonLabel,
  alternateLink,
}: Props) {
  const [state, formAction] = useActionState(action, initialState);

  // Random names generated once on mount to prevent browser autofill
  const [fieldNames, setFieldNames] = React.useState({
    email: "email_init",
    password: "password_init",
  });

  React.useEffect(() => {
    setFieldNames({
      email: `field_${Math.random().toString(36).slice(2, 11)}`,
      password: `field_${Math.random().toString(36).slice(2, 11)}`,
    });
  }, []);

  // Refs to sync values from random inputs to hidden real inputs
  const hiddenEmailRef = React.useRef<HTMLInputElement>(null);
  const hiddenPasswordRef = React.useRef<HTMLInputElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>, type: "email" | "password") => {
    if (type === "email" && hiddenEmailRef.current) {
      hiddenEmailRef.current.value = e.target.value;
    } else if (type === "password" && hiddenPasswordRef.current) {
      hiddenPasswordRef.current.value = e.target.value;
    }
  };

  const isSignUp = title.toLowerCase().includes("sign up") || buttonLabel.toLowerCase().includes("sign up");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-500">{description}</p>
      </div>

      <form className="space-y-4" action={formAction}>
        {/* Hidden inputs to capture real data for server action */}
        <input type="hidden" name="email" ref={hiddenEmailRef} />
        <input type="hidden" name="password" ref={hiddenPasswordRef} />

        {/* Dummy inputs to confuse simple scrapers/autofillers */}
        <div className="absolute opacity-0 -z-50 h-0 w-0 overflow-hidden">
          <input type="text" name="fake_username_honey" tabIndex={-1} autoComplete="off" />
          <input type="password" name="fake_password_honey" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="space-y-2">
          <label htmlFor="auth-email" className="text-sm font-medium text-slate-700">
            Email address
          </label>
          <input
            id="auth-email"
            /* Random name prevents browser from associating this with "email" */
            name={fieldNames.email}
            type="email"
            required
            placeholder="you@example.com"
            /* Strict autofill disabling attributes */
            autoComplete="off"
            data-lpignore="true"
            data-form-type="other"
            /* Sync to hidden input */
            onChange={(e) => handleInput(e, "email")}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-100"
          />
        </div>
        <div className="space-y-2">
          <label
            htmlFor="auth-password"
            className="text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            id="auth-password"
            name={fieldNames.password}
            type="password"
            required
            minLength={6}
            placeholder="••••••••"
            autoComplete="off"
            data-lpignore="true"
            data-form-type="other"
            onChange={(e) => handleInput(e, "password")}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus-visible:border-blue-400 focus-visible:ring-2 focus-visible:ring-blue-100"
          />
        </div>

        <SubmitButton pendingLabel="Submitting...">{buttonLabel}</SubmitButton>
        <FormMessage state={state} />
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        {alternateLink.label}{" "}
        <Link className="font-semibold text-blue-600" href={alternateLink.href}>
          here
        </Link>
        .
      </p>
    </div>
  );
}




