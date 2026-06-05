"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type Priority = "high" | "medium" | "low";

export interface TodoItemData {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
}

interface TodoItemProps {
  item: TodoItemData;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  high: { label: "높음", className: "bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900" },
  medium: { label: "보통", className: "bg-zinc-200 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-700 dark:text-zinc-200" },
  low: { label: "낮음", className: "bg-zinc-100 text-zinc-500 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-400" },
};

export function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  return (
    <div
      className={cn(
        "group flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-b-0",
        "transition-colors hover:bg-muted/40",
        item.completed && "opacity-50"
      )}
    >
      <Checkbox
        id={item.id}
        checked={item.completed}
        onCheckedChange={() => onToggle(item.id)}
        className="shrink-0"
      />

      <label
        htmlFor={item.id}
        className={cn(
          "flex-1 text-sm font-medium cursor-pointer leading-snug",
          item.completed && "line-through text-muted-foreground"
        )}
      >
        {item.text}
      </label>

      <Badge
        className={cn("shrink-0 text-xs font-medium px-1.5 py-0", priorityConfig[item.priority].className)}
      >
        {priorityConfig[item.priority].label}
      </Badge>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(item.id)}
        className="shrink-0 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        aria-label="삭제"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
