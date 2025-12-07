import { DeleteAccountModal } from "@/components/delete-account-modal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 p-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
                <p className="text-slate-500">Manage your account settings and preferences.</p>
            </div>

            <div className="space-y-6">
                <Card className="border-red-100 bg-red-50/50">
                    <CardHeader>
                        <CardTitle className="text-red-900">Danger Zone</CardTitle>
                        <CardDescription className="text-red-700">
                            Irreversible and destructive actions.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-between">
                        <div className="space-y-1">
                            <h3 className="font-medium text-slate-900">Delete Account</h3>
                            <p className="text-sm text-slate-500">
                                Permanently delete your account and all of your content.
                            </p>
                        </div>
                        <DeleteAccountModal />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
