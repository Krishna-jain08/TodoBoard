import { AuthForm } from "@/components/auth-form";
import { signIn } from "../actions";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <AuthForm
          action={signIn}
          title="Welcome back"
          description="Sign in to your account to continue"
          buttonLabel="Sign in"
          alternateLink={{
            href: "/signup",
            label: "Don't have an account? Sign up",
          }}
        />
      </div>
    </div>
  );
}



