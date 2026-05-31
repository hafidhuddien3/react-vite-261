import { useAPIStore } from "../store/isAPIStore";
import { useTodoStore } from "../store/todoStore";
import { useTodoStoreAPI } from "../store/todoStoreAPI";

export const useTodo = () => {
  const {
    todos: todosMem,
    addTodo: addTodoMem,
    editTodo: editTodoMem,
    toggleTodo: tonggleTodoMem,
    deleteTodo: deleteTodoMem,
  } = useTodoStore();
  const {
    todos: todosAPI,
    addTodo: addTodoAPI,
    editTodo: editTodoAPI,
    toggleTodo: tonggleTodoAPI,
    deleteTodo: deleteTodoAPI,
  } = useTodoStoreAPI();
  const { isAPI } = useAPIStore();
  const todos = isAPI ? todosAPI : todosMem;
  const addTodo = isAPI ? addTodoAPI : addTodoMem;
  const editTodo = isAPI ? editTodoAPI : editTodoMem;
  const toggleTodo = isAPI ? tonggleTodoAPI : tonggleTodoMem;
  const deleteTodo = isAPI ? deleteTodoAPI : deleteTodoMem;

  return {
    todos,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    isAPI
  };
};
