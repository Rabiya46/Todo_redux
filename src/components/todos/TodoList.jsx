import styled from "styled-components";
import Todo from "./Todo";

const TodoList = () => {
  return (
    <TodoListModule>
      {todos.map((todo) => (
        <Todo todo={todo} key={todo.id} />
      ))}
    </TodoListModule>
  );
};

export default TodoList;

const TodoListModule = styled.div`
  & {
    padding: 10px;
  }
`;
