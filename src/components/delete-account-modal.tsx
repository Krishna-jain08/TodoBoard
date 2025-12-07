"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, TriangleAlert } from "lucide-react";
import { deleteUserAccount } from "@/app/actions/delete-account";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function DeleteAccountModal() {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        setLoading(true);
        try {
            const result = await deleteUserAccount();
            if (result.success) {
                router.push("/goodbye");
            } else {
                console.error("Failed to delete account:", result.error);
                setLoading(false);
                setOpen(false);
            }
        } catch (error) {
            console.error("Unexpected error:", error);
            setLoading(false);
            setOpen(false);
        }
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete Account</Button>
            </AlertDialogTrigger>
            {/* 
        Custom styling inline here for the glassmorphism card effect 
        overriding the base content if needed, but we set base to transparent/0 border 
        so we can control it here or just assume base is good. 
        Actually, I set base to bg-transparent p-0 so I can build the card here.
      */}
            <AlertDialogContent className="bg-white/90 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-0 gap-0">

                {/* Red Icon Header Section */}
                <div className="flex flex-col items-center justify-center pt-8 pb-6 px-6 text-center">
                    <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-4 ring-8 ring-red-50">
                        <TriangleAlert className="h-6 w-6 text-red-600" />
                    </div>

                    <AlertDialogHeader className="space-y-2">
                        <AlertDialogTitle className="text-xl font-semibold text-slate-900 text-center tracking-tight">
                            Are you absolutely sure?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-center text-slate-500 max-w-[360px] mx-auto text-[15px] leading-relaxed">
                            This action is permanent and cannot be undone. All your tasks and account data will be deleted.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                </div>

                {/* Action Buttons Footer */}
                <AlertDialogFooter className="bg-slate-50/50 border-t border-slate-100 p-6 flex-col sm:flex-row gap-3 sm:space-x-0">
                    <AlertDialogCancel
                        disabled={loading}
                        className="flex-1 rounded-xl h-11 border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium shadow-sm hover:shadow transition-all mt-0"
                    >
                        Cancel
                    </AlertDialogCancel>
                    <Button
                        variant="destructive"
                        onClick={handleDelete}
                        disabled={loading}
                        className="flex-1 rounded-xl h-11 bg-red-600 hover:bg-red-700 text-white font-medium shadow-md shadow-red-200 hover:shadow-lg hover:shadow-red-200 hover:-translate-y-0.5 transition-all duration-200"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            "Delete Account"
                        )}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
