import styled from "styled-components";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import TodoActions from "./TodoActions";

const TodoApp = () => {
  const hasTodos = [];
  const completedTodosCount = [];
  const hasCompletedTodos = [];

  const addTodoHandler = (text) => {};

  const resetTodosHandler = () => {};

  const deleteCompletedTodosHandler = () => {};

  return (
    <AppModule>
      <h1>Todo App</h1>

      <TodoForm onAddTodo={addTodoHandler} />

      {hasTodos && (
        <TodoActions
          resetTodosHandler={resetTodosHandler}
          deleteCompletedTodosHandler={deleteCompletedTodosHandler}
          ifExistingCompletedTodo={hasCompletedTodos}
        />
      )}

      <TodoList />

      {completedTodosCount > 0 && (
        <h2>
          You have completed {completedTodosCount}{" "}
          {completedTodosCount > 1 ? "todos" : "todo"}
        </h2>
      )}
    </AppModule>
  );
};

export default TodoApp;

const AppModule = styled.div`
  & {
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
  }
  h1 {
    font-size: 2.2rem;
    margin-bottom: 40px;
    margin-top: 24px;
  }
`;
