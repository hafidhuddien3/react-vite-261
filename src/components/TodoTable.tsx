import React from "react";
import { Table, Badge } from "react-bootstrap";
import type { Todo } from "../types/todo";
import { CustomButton } from "./button/button";
import { useNavigate } from "react-router-dom";
import { useTodo } from "../hooks/useTodo";
import { deleteTodoAPI, toggleTodoAPI } from "../api/todoApi";

type Props = {
  todos: Todo[];
};

export const TodoTable: React.FC<Props> = ({ todos }) => {
  const navigation = useNavigate();
  const { toggleTodo, deleteTodo } = useTodo();

  return (
    <Table striped bordered hover responsive>
      <colgroup>
        <col style={{ width: "5%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "5%" }} />
      </colgroup>
      <thead>
        <tr>
          <th>#</th>
          <th>Todo</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo, index) => (
          <tr key={todo.id}>
            <td>{index + 1}</td>
            <td>{todo.todo}</td>
            <td>
              {todo.completed ? (
                <div
                  className="d-flex justify-content-center gap-2 flex-column flex-md-row"
                  style={{ flex: 0.5 }}
                >
                  <Badge bg="success">Completed</Badge>
                  <CustomButton
                    name=""
                    icon="bi-check-circle"
                    variant="success"
                    onClick={() => {
                      toggleTodo(todo.id)
                      toggleTodoAPI(todo)
                    }
                    }
                  />
                </div>
              ) : (
                <div
                  className="d-flex justify-content-center gap-2 flex-column flex-md-row"
                  style={{ flex: 0.5 }}
                >
                  <Badge bg="warning">Pending</Badge>
                  <CustomButton
                    name=""
                    icon="bi-circle white text-white"
                    variant="warning"
                    onClick={() => {
                      toggleTodo(todo.id)
                      toggleTodoAPI(todo)
                    }}
                  />
                </div>
              )}
            </td>
            <td
              className="d-flex justify-content-center gap-2 flex-column flex-md-row"
              style={{ flex: 0.5 }}
            >
              <CustomButton
                name=""
                icon="bi-pencil-square"
                onClick={() => navigation(`/edit-todos/${todo.id}`)}
              />

              <CustomButton
                name=""
                icon="bi-trash"
                variant="danger"
                onClick={() => {
                  if (confirm("Delete Todo?")) {
                    deleteTodoAPI(todo.id.toString());
                    deleteTodo(todo.id);
                  }
                }}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
