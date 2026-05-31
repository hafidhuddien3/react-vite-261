import apiClient from "./apiClient";
import type { Todo } from "../types/todo";

export const getTodosAPI = () =>
  apiClient.get(`/todos`);

export const getTodosByUserAPI = (userId: number) =>
  apiClient.get(`/todos/user/${userId}`);

export const addTodoAPI = (todo: Omit<Todo, "id"> & { userId: number }) =>
  apiClient.post("/todos/add", todo);

export const updateTodoAPI = (todo: Todo) =>{
  const editTodo = {
    todo: todo.todo, completed: todo.completed, userId: todo.completed
  }
  return apiClient.put(`/todos/${todo.id}`, editTodo);
}


export const toggleTodoAPI = (todo: Todo) =>
  apiClient.put(`/todos/${todo.id}`, {
    completed: !todo.completed,
  });

export const deleteTodoAPI = (id: string) =>
  apiClient.delete(`/todos/${id}`);
