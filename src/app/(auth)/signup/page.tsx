import { AuthForm } from "@/components/auth-form";
import { signUp } from "../actions";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <AuthForm
          action={signUp}
          title="Create account"
          description="Sign up to get started with your todos"
          buttonLabel="Sign up"
          alternateLink={{
            href: "/login",
            label: "Already have an account? Sign in",
          }}
        />
      </div>
    </div>
  );
}




