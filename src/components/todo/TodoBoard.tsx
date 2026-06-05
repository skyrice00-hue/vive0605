"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCheck } from "lucide-react";
import { TodoItem, type TodoItemData, type Priority } from "./TodoItem";
import { TodoInput } from "./TodoInput";

type Filter = "all" | "active" | "completed";

const STORAGE_KEY = "todo-list-v1";

function generateId(): string {
  return crypto.randomUUID();
}

function formatDate(date: Date): string {
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${days[date.getDay()]}요일`;
}

export function TodoBoard() {
  const [todos, setTodos] = useState<TodoItemData[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(formatDate(new Date()));
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setTodos(JSON.parse(stored));
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string, priority: Priority) => {
    setTodos((prev) => [
      ...prev,
      { id: generateId(), text, completed: false, priority, createdAt: new Date().toISOString() },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const total = todos.length;
  const progress = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase mb-1">
          {today}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          오늘의 할일
        </h1>
      </div>

      {/* Progress */}
      {total > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">
              {completedCount} / {total} 완료
            </span>
            <span className="text-xs font-semibold text-foreground">
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-1.5" />
        </div>
      )}

      {/* Input */}
      <div className="mb-6">
        <TodoInput onAdd={addTodo} />
      </div>

      <Separator className="mb-4" />

      {/* Filter Tabs */}
      <div className="flex items-center justify-between mb-1">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)}>
          <TabsList className="h-8 p-0.5">
            <TabsTrigger value="all" className="text-xs h-7 px-3">전체 {total}</TabsTrigger>
            <TabsTrigger value="active" className="text-xs h-7 px-3">
              진행 중 {total - completedCount}
            </TabsTrigger>
            <TabsTrigger value="completed" className="text-xs h-7 px-3">
              완료 {completedCount}
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {completedCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompleted}
            className="h-7 text-xs text-muted-foreground hover:text-destructive gap-1.5"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            완료 항목 삭제
          </Button>
        )}
      </div>

      {/* Todo List */}
      <div className="mt-3 border border-border rounded-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-muted-foreground">
              {filter === "completed"
                ? "완료된 항목이 없습니다."
                : filter === "active"
                ? "진행 중인 항목이 없습니다."
                : "할일을 추가해보세요."}
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <TodoItem
              key={item.id}
              item={item}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>

      {/* Footer */}
      {total > 0 && (
        <p className="mt-4 text-xs text-muted-foreground text-right">
          {total - completedCount}개 남음
        </p>
      )}
    </div>
  );
}
