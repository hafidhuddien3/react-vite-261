import React, { useState } from "react";
import { Form } from "react-bootstrap";
import type { Todo } from "../types/todo";
import { CustomButton } from "./button/button";
import { useTodoStore } from "../store/todoStore";
import { useNavigate } from "react-router-dom";

type Props = {
  mode?: "add" | "edit";
  id?: string;
};

export const TodoForm: React.FC<Props> = ({ mode, id }) => {
  const { todos, addTodo, editTodo } = useTodoStore();
  const editData = mode == 'edit' && todos.find((t) => t.id === id);
  const [title, setTitle] = useState(editData ? editData.title : "");
  const [description, setDescription] = useState(editData ? editData.description : "");
  const navigate = useNavigate();

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newTodo: Todo = {
      id: new Date().getTime().toString(),
      title,
      description,
      completed: false,
    };
    addTodo(newTodo);
    navigate("/");
    setTitle("");
    setDescription("");
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const todo: Todo = {
      id: id,
      title,
      description,
      completed: false,
    };
    editTodo(todo);
    navigate("/");
    setTitle("");
    setDescription("");
  };

  return (
    <Form onSubmit={mode === "edit" ? handleEdit : handleAdd}>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title"
          required
        />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description"
        />
      </Form.Group>
      <CustomButton name={mode == 'edit' ? "Edit Todo" : "Add Todo"} />
    </Form>
  );
};
