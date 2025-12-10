"use client";
import { useTodoStore } from "../../store/todoStore";

export default function ManageTodosPage() {
  const todos = useTodoStore((state) => state.todos);

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4">Manage Todos</h1>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center p-3 border rounded-lg bg-gray-50"
            >
              <span
                className={`font-medium ${
                  todo.completed ? "line-through text-gray-500" : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>

              <div className="flex gap-2">
                <button
                  onClick={() => useTodoStore.getState().toggleTodo(todo.id)}
                  className="px-3 py-1 rounded bg-blue-500 hover:bg-blue-600 text-white text-sm"
                >
                  Toggle
                </button>

                <button
                  onClick={() => useTodoStore.getState().deleteTodo(todo.id)}
                  className="px-3 py-1 rounded bg-red-500 hover:bg-red-600 text-white text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
