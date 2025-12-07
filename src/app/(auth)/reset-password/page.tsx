import { ResetPasswordForm } from "@/components/reset-password-form";
import { resetPassword } from "../actions";

export default function ResetPasswordPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
            <div className="w-full max-w-md">
                <ResetPasswordForm action={resetPassword} />
            </div>
        </div>
    );
}
