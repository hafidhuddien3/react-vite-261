import { Container } from "react-bootstrap";
import { TodoTable } from "../components/TodoTable";
import { CustomButton } from "../components/button/button";
import { useNavigate } from "react-router-dom";
import { useTodoStore } from "../store/todoStore";
import { useAPIStore } from "../store/isAPIStore";
import { useEffect } from "react";
import { useTodoStoreAPI } from "../store/todoStoreAPI";
import { getTodosAPI } from "../api/todoApi";

function TodoPage() {
  const navigate = useNavigate();
  const { todos: todosMem } = useTodoStore();
  const { todos: todosAPI, setTodos } = useTodoStoreAPI();
  const { isAPI, toggleAPI } = useAPIStore();
  const todos = isAPI ? todosAPI : todosMem;

  useEffect(() => {
    if (isAPI) {
      todos.length === 0 && getTodosAPI().then((res) => {
        setTodos(res?.data?.todos || []);
      });
    }
  }, [isAPI]);

  return (
    <Container className="mt-5">
      <div
        style={{ display: "flex", justifyContent: "flex-end" }}
        className="mb-3"
      >
        <CustomButton
          name={"Switch to"+(!isAPI ? " (API)" : " (Local)")+" Version"}
          icon=""
          onClick={() => {
            toggleAPI();
          }}
        />
      </div>
      <h1 className="mb-4">Todo App {isAPI ? " (API)" : " (Local)"}</h1>
      <hr />
      <div
        style={{ display: "flex", justifyContent: "flex-end" }}
        className="mb-3"
      >
        <CustomButton
          name="Add Todo"
          onClick={() => {
            navigate("/add-todos");
          }}
        />
      </div>
      <TodoTable todos={todos} />
    </Container>
  );
}

export default TodoPage;
