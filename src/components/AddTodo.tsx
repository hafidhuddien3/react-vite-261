import React, { useState } from "react"
import { Form, Button } from "react-bootstrap"
import type { Todo } from "../types/todo"
import { CustomButton } from "./button/button"

type Props = {
  onAdd: (todo: Todo) => void
}

export const AddTodo: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newTodo: Todo = {
      id: new Date().getTime().toString(),
      title,
      description,
      completed: false,
    }
    onAdd(newTodo)
    setTitle("")
    setDescription("")
  }

  return (
    <Form onSubmit={handleSubmit}>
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
      <CustomButton name="Add Todo" />
    </Form>
  )
}
