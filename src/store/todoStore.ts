import { create } from "zustand"

type Todo = {
  id: string
  title: string
  description: string
  completed: boolean
}

type TodoState = {
  todos: Todo[]
  addTodo: (todo: Todo) => void
  editTodo: (todo: Todo) => void
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
}

export const useTodoStore = create<TodoState>((set) => ({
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
}))
