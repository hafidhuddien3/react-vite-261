import React from "react";
import { Table, Badge } from "react-bootstrap";
import type { Todo } from "../types/todo";
import { CustomButton } from "./button/button";
import { useNavigate } from "react-router-dom";

type Props = {
  todos: Todo[];
};

export const TodoTable: React.FC<Props> = ({ todos }) => {
  const navigation = useNavigate();

  return (
    <Table striped bordered hover responsive>
      <colgroup>
        <col style={{ width: "5%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "10%" }} />
        <col style={{ width: "5%" }} />
      </colgroup>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Description</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todo, index) => (
          <tr key={todo.id}>
            <td>{index + 1}</td>
            <td>{todo.title}</td>
            <td>{todo.description}</td>
            <td>
              {todo.completed ? (
                <Badge bg="success">Completed</Badge>
              ) : (
                <Badge bg="warning">Pending</Badge>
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
                    // delete todo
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
