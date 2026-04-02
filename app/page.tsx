import TodoList from "@/components/todo-list";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Todo List</h1>
          <p className="text-sm text-muted-foreground mt-1">
            할 일을 관리하세요
          </p>
        </div>
        <TodoList />
      </div>
    </main>
  );
}
