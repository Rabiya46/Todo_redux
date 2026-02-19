# Todo App — Redux Toolkit

## Орнотуу

```bash
npm install @reduxjs/toolkit react-redux
```

---

## Структура

```
src/
├── store/
│   ├── store.js          ← configureStore
│   └── todosSlice.js     ← slice, actions, selectors
├── components/todos/
│   ├── TodoApp.jsx       ← useSelector, useDispatch
│   ├── TodoList.jsx      ← useSelector(selectAllTodos)
│   └── Todo.jsx          ← dispatch(action({ payload }))
└── main.jsx              ← <Provider store={store}>
```

---

## Кантип иштейт

### 1. Slice түзүү (`todosSlice.js`)

```js
const todosSlice = createSlice({
  name: "todos",
  initialState: { items: [] },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({ text: action.payload.text, ... });
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload.id);
    },
  },
});

// Actions экспорт
export const { addTodo, deleteTodo } = todosSlice.actions;

// Reducers экспорт
export default todosSlice.reducer;
```

### 2. Selectors (`todosSlice.js`)

```js
// Бардык todos
export const selectAllTodos = (state) => state.todos.items;

// Аткарылган todos санагы
export const selectCompletedTodosCount = (state) =>
  state.todos.items.filter((todo) => todo.isCompleted).length;
```

### 3. Store (`store.js`)

```js
const store = configureStore({
  reducer: { todos: todosReducer },
});
```

### 4. Provider (`main.jsx`)

```jsx
<Provider store={store}>
  <App />
</Provider>
```

### 5. Компонентте колдонуу

```jsx
// Данные алуу
const todos = useSelector(selectAllTodos);
const count = useSelector(selectCompletedTodosCount);

// Action жиберүү (payload менен)
const dispatch = useDispatch();
dispatch(addTodo({ text: "Жаңы задача" }));
dispatch(deleteTodo({ id: 123 }));
dispatch(updateTodo({ id: 123, text: "Жаңыланган текст" }));
```
