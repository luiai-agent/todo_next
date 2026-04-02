"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus } from "lucide-react";

type Filter = "all" | "active" | "done";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Next.js 앱 만들기", done: true },
    { id: 2, text: "shadcn/ui 설정하기", done: true },
    { id: 3, text: "Todo 기능 구현하기", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setTodos((prev) => prev.filter((t) => !t.done));
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const activeCount = todos.filter((t) => !t.done).length;
  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="w-full max-w-md space-y-4">
      {/* Input */}
      <div className="flex gap-2">
        <Input
          placeholder="할 일을 입력하세요..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && addTodo()}
          className="flex-1"
        />
        <Button onClick={addTodo} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Stats & filters */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Badge variant="secondary">{activeCount} 남음</Badge>
          {doneCount > 0 && (
            <Badge variant="outline">{doneCount} 완료</Badge>
          )}
        </div>
        <div className="flex gap-1">
          {(["all", "active", "done"] as Filter[]).map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "ghost"}
              size="sm"
              onClick={() => setFilter(f)}
              className="text-xs"
            >
              {f === "all" ? "전체" : f === "active" ? "진행중" : "완료"}
            </Button>
          ))}
        </div>
      </div>

      {/* Todo items */}
      <div className="divide-y divide-border rounded-lg border">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            항목이 없습니다
          </p>
        ) : (
          filtered.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 px-4 py-3 group"
            >
              <Checkbox
                id={`todo-${todo.id}`}
                checked={todo.done}
                onCheckedChange={() => toggleTodo(todo.id)}
              />
              <label
                htmlFor={`todo-${todo.id}`}
                className={`flex-1 cursor-pointer text-sm select-none ${
                  todo.done ? "line-through text-muted-foreground" : ""
                }`}
              >
                {todo.text}
              </label>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                onClick={() => deleteTodo(todo.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))
        )}
      </div>

      {/* Clear done */}
      {doneCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs text-muted-foreground"
          onClick={clearDone}
        >
          완료된 항목 모두 삭제
        </Button>
      )}
    </div>
  );
}
