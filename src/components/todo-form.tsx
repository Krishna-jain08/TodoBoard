"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { ActionState } from "@/lib/form-state";
import { SubmitButton } from "./submit-button";
import { FormMessage } from "./form-message";

type Props = {
  action: (_state: ActionState, formData: FormData) => Promise<ActionState>;
  title?: string;
  date?: string | null;
  description?: string | null;
  category?: "work" | "study" | "personal" | "ideas" | "projects" | null;
  todoId?: string;
  buttonLabel: string;
  cancelHref: string;
};

const initialState: ActionState = null;

export function TodoForm({
  action,
  title = "",
  date,
  description = "",
  category,
  todoId,
  buttonLabel,
  cancelHref,
}: Props) {
  const [state, formAction] = useActionState(action, initialState);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    date ? new Date(date) : undefined
  );
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(category || undefined);

  return (
    <Card className="w-full shadow-md border-slate-200">
      <form action={formAction}>
        <CardContent className="space-y-6 pt-6">
          {todoId && <input type="hidden" name="id" value={todoId} />}

          {/* Hidden inputs for non-native components */}
          {selectedCategory && <input type="hidden" name="category" value={selectedCategory} />}
          <input
            type="hidden"
            name="date"
            value={selectedDate ? selectedDate.toISOString() : ""}
          />

          <div className="space-y-2">
            <Label htmlFor="title" className="text-base font-semibold text-slate-900">Task Name</Label>
            <Input
              id="title"
              name="title"
              placeholder="What needs to be done?"
              defaultValue={title}
              required
              className="h-11 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium text-slate-700">Description (Optional)</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Add a description..."
              defaultValue={description || ""}
              rows={3}
              className="resize-none"
            />
          </div>

          {/* Category and Date in one row */}
          <div className="flex gap-4">
            <div className="space-y-2 w-48">
              <Label className="text-sm font-medium text-slate-700">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full h-9 justify-start text-left font-normal text-sm",
                      !selectedDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2 flex-1">
              <Label className="text-sm font-medium text-slate-700">Category</Label>
              <Select
                defaultValue={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="work">Work</SelectItem>
                  <SelectItem value="study">Study</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="ideas">Ideas</SelectItem>
                  <SelectItem value="projects">Projects</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center items-center gap-4 border-t bg-slate-50/50 px-6 py-4">
          <Link
            href={cancelHref}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-32 h-10 rounded-md"
            )}
          >
            Cancel
          </Link>
          <SubmitButton className="w-32 h-10 py-2 text-sm font-medium rounded-md">
            {buttonLabel}
          </SubmitButton>
        </CardFooter>
        <div className="px-6 pb-4">
          <FormMessage state={state} />
        </div>
      </form>
    </Card>
  );
}

