import {create} from "zustand";

const initialTodos=[
    {
        id:'1',
        text:'Learn Zustand',
        completed:true
    },
    {
        id:'2',
        text:'Learn React',
        completed:false
    },
    {
        id:'3',
        text:'Learn Redux',
        completed:false
    },
    {
        id:'4',
        text:'Learn MobX',
        completed:false
    }
]

export const useTodoStore = create((set) => ({
    todos:initialTodos,
    addTodo:(text)=>set((state)=>({
        todos:[...state.todos,{id:Date.now(),text,completed:false}]
    })),
    deleteTodo:(id)=>set((state)=>({
        todos:state.todos.filter(todo=>todo.id!==id)
    })),
    toggleTodo:(id)=>set((state)=>({
        todos:state.todos.map(todo=>todo.id===id?{...todo,completed:!todo.completed}:todo)
    }))
}))