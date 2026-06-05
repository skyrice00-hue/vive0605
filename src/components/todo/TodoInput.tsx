"use client";

import { useState, KeyboardEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import type { Priority } from "./TodoItem";

interface TodoInputProps {
  onAdd: (text: string, priority: Priority) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, priority);
    setText("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex gap-2">
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="새 할일을 입력하세요..."
        className="flex-1 h-9 text-sm"
        aria-label="할일 입력"
      />
      <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
        <SelectTrigger className="w-20 h-9 text-xs" aria-label="우선순위 선택">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high" className="text-xs">높음</SelectItem>
          <SelectItem value="medium" className="text-xs">보통</SelectItem>
          <SelectItem value="low" className="text-xs">낮음</SelectItem>
        </SelectContent>
      </Select>
      <Button
        onClick={handleSubmit}
        size="sm"
        className="h-9 px-3"
        aria-label="할일 추가"
      >
        <Plus className="h-4 w-4" />
        <span className="sr-only">추가</span>
      </Button>
    </div>
  );
}
