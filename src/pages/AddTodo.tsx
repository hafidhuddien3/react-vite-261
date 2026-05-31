import { Container } from "react-bootstrap";
import { useTodoStore } from "../store/todoStore";
import type { Todo } from "../types/todo";
import { AddTodo } from "../components/AddTodo";
import { useNavigate } from "react-router-dom";

export function AddTodoPage() {
  const { addTodo } = useTodoStore();
  const navigate = useNavigate();

  const handleAddTodo = (todo: Todo) => {
    addTodo(todo);
    navigate("/");
  };

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Todo App</h1>
      <hr />
      <>
        <div
          style={{ display: "flex", justifyContent: "flex-start" }}
          className="mb-3"
        ></div>
        <AddTodo onAdd={handleAddTodo} />
      </>
    </Container>
  );
}
