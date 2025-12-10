"use client";
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useTodoStore} from "../../store/todoStore";

export default function AddTodoPage() {
    const [taskText, setTaskText] = useState('');
    const router = useRouter();
    const addTodo=useTodoStore(state=>state.addTodo);


    const handleSubmit = (e) => {
        e.preventDefault();
        if (taskText.trim()) {
            addTodo(taskText.trim());
            setTaskText('');
            router.push('/manage-todos');
        }
    }

    return (
        <div className='min-h-screen bg-gray-100 flex items-center justify-center p-6'>
            <div className='bg-gray-300 shadow-lg p-8 w-full max-w-md'>
            <h1 className='text-2xl font-bold mb-4 text-gray-800 text-center'>Add new Todo</h1>
            <form onSubmit={handleSubmit}>
                <input
                 type="text" 
                 value={taskText}
                 onChange={(e) => setTaskText(e.target.value)} 
                 placeholder='Enter a new task'
                 className='w-full p-3 border rounded-lg mb-4 focus:outline-none focus:border-black text-black'
                 />
                 <button 
                 className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition shadow-md'
                 type="submit">Add</button>
            </form>
            <p className='mt-4 text-gray-600 text-center'>Task: {taskText}</p>
          </div>
        </div>
    )
}