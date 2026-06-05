import { TodoBoard } from "@/components/todo/TodoBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-background px-4 py-16 sm:px-8">
      <TodoBoard />
    </main>
  );
}
