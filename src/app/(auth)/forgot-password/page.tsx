import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { forgotPassword } from "../actions";

export default function ForgotPasswordPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md">
                <ForgotPasswordForm action={forgotPassword} />
            </div>
        </div>
    );
}
