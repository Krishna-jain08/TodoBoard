"use client";

import { useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, Search, Trash2, Edit2, CheckCircle2, MoreVertical, Copy, Briefcase, BookOpen, User, Lightbulb, FolderKanban, Clock, CheckCircle, AlertCircle, ListTodo, Edit } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Todo } from "@/lib/database.types";
import { deleteTodo, toggleTodo, copyTodo, deleteMultipleTodos } from "@/app/dashboard/actions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categoryColors = {
  work: "bg-purple-100 text-purple-700 border-purple-200",
  study: "bg-indigo-100 text-indigo-700 border-indigo-200",
  personal: "bg-green-100 text-green-700 border-green-200",
  ideas: "bg-amber-100 text-amber-700 border-amber-200",
  projects: "bg-pink-100 text-pink-700 border-pink-200",
};

const statusColors = {
  pending: "bg-red-100 text-red-700 border-red-200",
  completed: "bg-green-100 text-green-700 border-green-200",
};

export function TodoList({ todos }: { todos: Todo[] }) {
  const [search, setSearch] = useState("");
  const [selectedTodos, setSelectedTodos] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("active");
  const [selectionMode, setSelectionMode] = useState(false);

  const categories = [
    { id: "all", label: "All", icon: ListTodo },
    { id: "work", label: "Work", icon: Briefcase },
    { id: "study", label: "Study", icon: BookOpen },
    { id: "personal", label: "Personal", icon: User },
    { id: "ideas", label: "Ideas", icon: Lightbulb },
    { id: "projects", label: "Projects", icon: FolderKanban },
  ];

  const statuses = [
    { id: "active", label: "Active", icon: Clock },
    { id: "completed", label: "Completed", icon: CheckCircle },
    { id: "overdue", label: "Overdue", icon: AlertCircle },
  ];

  const filteredTodos = todos
    .filter((todo) => {
      const matchesSearch = todo.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "all" || todo.category === selectedCategory;

      // Get today's date at midnight for comparison
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let matchesStatus = false;

      if (selectedStatus === "active") {
        // Pending tasks with today or future dates, or no date
        matchesStatus = todo.status === "pending" &&
          (!todo.date || new Date(todo.date) >= today);
      } else if (selectedStatus === "completed") {
        // All completed tasks
        matchesStatus = todo.status === "completed";
      } else if (selectedStatus === "overdue") {
        // Pending tasks with past dates
        matchesStatus = todo.status === "pending" &&
          !!todo.date && new Date(todo.date) < today;
      }

      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (!a.date && !b.date) return 0;
      if (!a.date) return 1;
      if (!b.date) return -1;
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });

  const toggleSelection = (todoId: string) => {
    setSelectedTodos((prev) =>
      prev.includes(todoId)
        ? prev.filter((id) => id !== todoId)
        : [...prev, todoId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedTodos.length === filteredTodos.length) {
      setSelectedTodos([]);
      setSelectionMode(false);
    } else {
      setSelectedTodos(filteredTodos.map((todo) => todo.id));
      setSelectionMode(true);
    }
  };

  const handleBulkDelete = async () => {
    const formData = new FormData();
    formData.append("ids", JSON.stringify(selectedTodos));
    await deleteMultipleTodos(formData);
    setSelectedTodos([]);
    setSelectionMode(false);
  };

  const allSelected = filteredTodos.length > 0 && selectedTodos.length === filteredTodos.length;

  if (!todos.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 p-6 mb-6 shadow-soft">
          <CheckCircle2 className="h-10 w-10 text-blue-500" />
        </div>
        <p className="text-xl font-bold text-slate-900">No todos yet</p>
        <p className="mt-3 text-base text-slate-500 max-w-md">
          Start tracking your tasks by adding your first todo item.
        </p>
        <Button asChild className="mt-8 rounded-xl px-6 py-3 shadow-soft-lg hover:shadow-hover transition-all duration-200">
          <Link href="/dashboard/new">Add your first todo</Link>
        </Button>
      </div>
    );
  }

  const showCheckboxes = selectedTodos.length > 0;

  return (
    <div className="space-y-6">
      {selectedTodos.length > 0 && (
        <div className="flex items-center justify-between p-4 glass-effect rounded-xl shadow-soft-lg animate-in slide-in-from-top-2 duration-200">
          <span className="font-semibold text-blue-900">
            {selectedTodos.length} {selectedTodos.length === 1 ? 'item' : 'items'} selected
          </span>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleBulkDelete}
            className="rounded-lg shadow-soft hover:shadow-soft-lg transition-all duration-200"
          >
            Delete Selected
          </Button>
        </div>
      )}

      <div className="flex items-center gap-4 justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <Input
            placeholder="Search todos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 pr-4 py-6 text-base bg-white rounded-2xl shadow-soft border-slate-200 focus:shadow-soft-lg focus:border-blue-300 transition-all duration-200"
          />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-xl shadow-soft hover:shadow-soft-lg transition-all duration-200" title="Filters">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-1.5 text-sm font-semibold">Actions</div>
            <DropdownMenuItem onClick={toggleSelectAll} className="cursor-pointer">
              {allSelected ? "Unselect All" : "Select All"}
            </DropdownMenuItem>

            <div className="border-t my-1"></div>

            <div className="px-2 py-1.5 text-sm font-semibold">Category</div>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <DropdownMenuItem
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "cursor-pointer flex items-center gap-2",
                    selectedCategory === category.id && "bg-slate-100"
                  )}
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  {category.label}
                </DropdownMenuItem>
              );
            })}

            <div className="border-t my-1"></div>

            <div className="px-2 py-1.5 text-sm font-semibold">Status</div>
            {statuses.map((status) => {
              const Icon = status.icon;
              return (
                <DropdownMenuItem
                  key={status.id}
                  onClick={() => setSelectedStatus(status.id)}
                  className={cn(
                    "cursor-pointer flex items-center gap-2",
                    selectedStatus === status.id && "bg-slate-100"
                  )}
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  {status.label}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {filteredTodos.map((todo) => {
          const isSelected = selectedTodos.includes(todo.id);
          const isOverdue = todo.date && new Date(todo.date) < new Date() && !todo.is_complete;

          return (
            <div
              key={todo.id}
              className={cn(
                "group flex justify-between items-center w-full rounded-xl p-4 transition-all duration-200",
                isSelected
                  ? "bg-blue-50/80 shadow-soft-lg"
                  : "bg-white/60 shadow-soft hover:shadow-soft-lg hover:bg-white/90 hover:scale-[1.01]"
              )}
            >
              <div className={cn(
                "flex items-center gap-4 flex-1",
                !showCheckboxes && "pl-2"
              )}>
                {showCheckboxes && (
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleSelection(todo.id)}
                    className="checkbox-circle checkbox-fade-in"
                  />
                )}

                <form action={toggleTodo}>
                  <input type="hidden" name="id" value={todo.id} />
                  <input
                    type="hidden"
                    name="next"
                    value={(!todo.is_complete).toString()}
                  />
                  <button
                    type="submit"
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-full border-2 transition-all duration-200",
                      todo.is_complete
                        ? "border-blue-600 bg-blue-600 text-white scale-100"
                        : "border-slate-300 text-transparent hover:border-blue-500 hover:bg-blue-50 hover:scale-110"
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                </form>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-lg font-semibold transition-all",
                        todo.is_complete && "text-green-700",
                        isOverdue && !todo.is_complete && "text-rose-600"
                      )}
                    >
                      {todo.title}
                    </span>
                  </div>
                  {todo.description && (
                    <span className="text-sm text-slate-500 line-clamp-2">
                      {todo.description}
                    </span>
                  )}
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    {/* Category badge hidden from UI */}
                    {/* {todo.category && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "capitalize px-2 py-0.5 font-normal",
                          categoryColors[todo.category]
                        )}
                      >
                        {todo.category}
                      </Badge>
                    )} */}
                    {/* Status badge hidden from UI */}
                    {/* {todo.status && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "capitalize px-2 py-0.5 font-normal",
                          statusColors[todo.status]
                        )}
                      >
                        {todo.status}
                      </Badge>
                    )} */}
                    {todo.date && (
                      <span className="pill-badge">
                        <Calendar className="h-3.5 w-3.5" />
                        {format(new Date(todo.date), "MMM d, yyyy")}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-all duration-200 rounded-lg hover:bg-slate-100">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href={`/dashboard/${todo.id}/edit`} className="flex items-center gap-2 cursor-pointer">
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <form action={deleteTodo}>
                      <input type="hidden" name="id" value={todo.id} />
                      <button type="submit" className="flex items-center gap-2 w-full text-rose-600 cursor-pointer">
                        <Trash2 className="h-4 w-4" />
                        <span className="text-sm">Delete</span>
                      </button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        })}

        {filteredTodos.length === 0 && search && (
          <div className="text-center py-16 px-4">
            <p className="text-lg font-semibold text-slate-700">No todos found</p>
            <p className="mt-2 text-sm text-slate-500">Try searching with different keywords</p>
          </div>
        )}
      </div>
    </div>
  );
}
