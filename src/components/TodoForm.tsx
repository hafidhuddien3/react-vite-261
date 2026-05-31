import React, { useState } from "react";
import { Form } from "react-bootstrap";
import type { Todo } from "../types/todo";
import { CustomButton } from "./button/button";
import { useNavigate } from "react-router-dom";
import { useTodo } from "../hooks/useTodo";
import { addTodoAPI, updateTodoAPI } from "../api/todoApi";

type Props = {
  mode?: "add" | "edit";
  id?: string;
};

export const TodoForm: React.FC<Props> = ({ mode, id }) => {
  const { todos, addTodo, editTodo, isAPI } = useTodo();
  const editData = mode == "edit" && todos.find((t) => t.id === parseInt(id));
  const [title, setTitle] = useState(editData ? editData.todo : "");
  const navigate = useNavigate();

  /**
   * Handle form submission to add a new Todo.
   * - Prevents default form behavior.
   * - Creates a new Todo object with unique timestamp ID.
   * - Calls addTodo() to store the new Todo.
   * - Navigates back to home ("/").
   * - Resets form fields (title, description).
   *
   * @param {React.FormEvent} e - Form submit event
   */
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const newTodo: Todo = {
      id: parseInt(new Date().getTime().toString()),
      todo: title,
      completed: false,
      userId: 1,
    };
    isAPI && (await addTodoAPI(newTodo));
    addTodo(newTodo);
    navigate("/");
    setTitle("");
  };

  /**
   * Handle form submission to edit an existing Todo.
   * - Prevents default form behavior.
   * - Creates a Todo object with the existing ID.
   * - Calls editTodo() to update the Todo in store.
   * - Navigates back to home ("/").
   * - Resets form fields (title, description).
   *
   * @param {React.FormEvent} e - Form submit event
   */
  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    const todo: Todo = {
      id: parseInt(id),
      todo: title,
      completed: editData?.completed || false,
      userId: editData?.userId || 1,
    };
    isAPI && (await updateTodoAPI(todo));
    editTodo(todo);
    navigate("/");
    setTitle("");
  };

  return (
    <Form onSubmit={mode === "edit" ? handleEdit : handleAdd}>
      <Form.Group className="mb-3">
        <Form.Label>Todo</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo"
          required
        />
      </Form.Group>
      <CustomButton name={mode == "edit" ? "Edit Todo" : "Add Todo"} />
    </Form>
  );
};
