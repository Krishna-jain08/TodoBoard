import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GoodbyePage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
            <div className="max-w-md w-full space-y-8 text-center">
                <div className="space-y-4">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                        Account Deleted
                    </h1>
                    <p className="text-lg text-slate-600">
                        Your account has been permanently deleted. We're sorry to see you go.
                    </p>
                </div>
                <div className="flex justify-center gap-4">
                    <Link href="/login">
                        <Button size="lg" className="w-full sm:w-auto">
                            Create New Account
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
