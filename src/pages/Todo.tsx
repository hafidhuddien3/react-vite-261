import { useState } from "react"
import { Container } from "react-bootstrap"
import type { Todo } from "../types/todo"
import { TodoTable } from "../components/TodoTable"
import { AddTodo } from "../components/AddTodo"

function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([])

  const handleAddTodo = (todo: Todo) => {
    setTodos([...todos, todo])
  }

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Todo App</h1>
      <AddTodo onAdd={handleAddTodo} />
      <hr />
      <TodoTable todos={todos} />
    </Container>
  )
}

export default TodoPage
