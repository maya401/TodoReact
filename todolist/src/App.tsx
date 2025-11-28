import { useState } from "react";
import TodoForm from "./components/form";
import Todo from "./components/todo";
import type { tableau } from "./components/typage/type";

function App() {
  const data: tableau[] = [
    { text: "apprendre jsx", isComplete: false },
    { text: "apprendre  reac", isComplete: false },
    { text: "apprendre html", isComplete: false },
  ];
  const [todos, setTodos] = useState<tableau[]>(data);

  const addTodo = ({ text, isComplete }: tableau) => {
    const element = {
      text: text,
      isComplete: isComplete,
    };
    const newTodos = [...todos, element];
    setTodos(newTodos);
  };

  console.log(todos);

  return (
    <div className="h-screen bg-blue-700 flex items-center justify-center">
      <div className="bg-gray-300 items-center justify-center px-9 py-10 shadow-xl ">
        {todos.map((todo, index) => (
          <Todo todo={todo} key={index} />
        ))}

        <TodoForm addTodo={addTodo} />
      </div>
    </div>
  );
}

export default App;
