import { useState } from "react";
import { Container } from "react-bootstrap";
import type { Todo } from "../types/todo";
import { TodoTable } from "../components/TodoTable";
import { AddTodo } from "../components/AddTodo";
import { CustomButton } from "../components/button/button";

function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [mode, setMode] = useState<"add" | "edit" | "">("");

  const handleAddTodo = (todo: Todo) => {
    setTodos([...todos, todo]);
  };

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Todo App</h1>
      <hr />
      {mode == "add" && (
        <>
          <div
            style={{ display: "flex", justifyContent: "flex-start" }}
            className="mb-3"
          >
            <CustomButton
              name="Menu"
              icon="bi-arrow-left"
              variant="secondary"
              onClick={() => {
                setMode("");
              }}
            />
          </div>
          <AddTodo onAdd={handleAddTodo} setMode={setMode} />
        </>
      )}
      {mode == "edit" && (
        <>
          <div
            style={{ display: "flex", justifyContent: "flex-start" }}
            className="mb-3"
          >
            <CustomButton
              name="Menu"
              icon="bi-arrow-left"
              variant="secondary"
              onClick={() => {
                setMode("");
              }}
            />
          </div>
          <AddTodo onAdd={handleAddTodo} setMode={setMode} />
        </>
      )}
      {!mode && (
        <>
          <div
            style={{ display: "flex", justifyContent: "flex-end" }}
            className="mb-3"
          >
            <CustomButton
              name="Add Todo"
              onClick={() => {
                setMode("add");
              }}
            />
          </div>
          <TodoTable todos={todos} setMode={setMode} />
        </>
      )}
    </Container>
  );
}

export default TodoPage;
