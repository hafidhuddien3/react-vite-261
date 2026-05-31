import { Container } from "react-bootstrap";
import { TodoForm } from "../components/TodoForm";
import { useParams } from "react-router-dom";

export function TodoFormPage() {
  const { id } = useParams();
  const mode = id ? "edit" : "add";

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Todo App</h1>
      <hr />
      <>
        <div
          style={{ display: "flex", justifyContent: "flex-start" }}
          className="mb-3"
        ></div>
        {mode == "edit" ? (
          <TodoForm mode={mode} id={id} />
        ) : (
          <TodoForm mode={mode} />
        )}
      </>
    </Container>
  );
}
