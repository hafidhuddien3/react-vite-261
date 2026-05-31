import { create } from "zustand"
import type { Todo } from "../types/todo"

type TodoState = {
  todos: Todo[]
  addTodo: (todo: Todo) => void
  editTodo: (todo: Todo) => void
  setTodos: (todos: Todo[]) => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
}

export const useTodoStoreAPI = create<TodoState>((set) => ({
  todos: [],
  addTodo: (todo) => set((state) => ({ todos: [...state.todos, todo] })),
  editTodo: (todo) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === todo.id ? { ...t, ...todo } : t
      ),
    })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),
  deleteTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    })),
  setTodos: (todos) =>
    set(() => ({
      todos: todos,
    })),
}))
