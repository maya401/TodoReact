import { useState } from "react";
import type {  tableau } from "./typage/type";

export default function TodoForm({ addTodo }:any) {
  const [todo, setTodo] = useState<tableau[]>();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!todo) return;
    addTodo(todo);
    setTodo("");
  };

  return (
    <form className="" onSubmit={handleSubmit}>
      <input
        type="text"
        className="bg-white border px-4 py-3 rounded-lg"
        value={todo}
        onChange={(event) => setTodo(event.target.value)}
      />
    </form>
  );
}
