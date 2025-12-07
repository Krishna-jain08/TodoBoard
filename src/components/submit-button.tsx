"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  pendingLabel = "Submitting...",
  className,
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className={cn(
        "bg-blue-600 text-white hover:bg-blue-700 w-full rounded-xl font-bold text-lg py-6", // Blue color, larger, rounded
        className
      )}
    >
      {pending ? pendingLabel : children}
    </Button>
  );
}




