"use client";

import { useTodoStore } from "../store/todoStore";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter(); 
  const todos = useTodoStore((state) => state.todos);

  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600 mb-6">A summary of your tasks</p>

        <button
          className="bg-blue-500 rounded-xl p-2 m-2 w-[100px]"
          onClick={() => router.push("/login")}
        >
          Login
        </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-blue-100 shadow-md rounded-xl p-5 text-center">
          <h2 className="text-lg font-semibold text-gray-700">Total Tasks</h2>
          <p className="text-3xl font-bold mt-2">{totalTasks}</p>
        </div>
        <div className="bg-blue-100 shadow-md rounded-xl p-5 text-center">
          <h2 className="text-lg font-semibold text-black">Completed</h2>
          <p className="text-3xl font-bold mt-2">{completedTasks}</p>
        </div>
        <div className="bg-blue-100 shadow-md rounded-xl p-5 text-center">
          <h2 className="text-lg font-semibold text-black">Pending</h2>
          <p className="text-3xl font-bold mt-2">{pendingTasks}</p>
        </div>
      </div>

       
      </div>
    </div>
  );
}
