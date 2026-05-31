import { Container } from "react-bootstrap";
import { TodoTable } from "../components/TodoTable";
import { CustomButton } from "../components/button/button";
import { useNavigate } from "react-router-dom";
import { useTodoStore } from "../store/todoStore";

function TodoPage() {
  const navigate = useNavigate();
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore();

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Todo App</h1>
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
