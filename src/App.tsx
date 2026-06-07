import { useEffect, useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import type { Todo } from "./types/Todo";
function App() {
  const [todoArr, setTodoArr] = useState<Todo[]>(()=> {
    let storedTodos = localStorage.getItem("todoList");
    console.log('get stored todos ->', storedTodos);
    return storedTodos ? JSON.parse(storedTodos) : [];
  });
  const [todo, setTodo] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todoArr));
    console.log('stored todos ->', todoArr);
  }, [todoArr]);

  // useEffect(() => {
  //   let storedTodos = localStorage.getItem("todoList");
  //   console.log('get stored todos ->', storedTodos);
  //   if (storedTodos) {
  //     setTodoArr(JSON.parse(storedTodos));
  //   }
  // }, []);

  const addTodoToList = () => {
    if (!todo.trim()) return;
    setTodoArr([...todoArr, { text: todo, id: Date.now(), completed: false }]);
    setTodo("");
  };

  const deleteTodoFromList = (indexTobeDeleted: number) => {
    setTodoArr((oldTodoArr) =>
      oldTodoArr.filter((_, index) => index !== indexTobeDeleted),
    );
  };

  const setCompletedTodo = (idTobeCompleted: number) => {
    console.log("Checkbox clicked", idTobeCompleted);
    setTodoArr((oldTodoArr) =>
      oldTodoArr.map((todo) => {
        console.log("idTobeCompleted =>", idTobeCompleted);
        if (todo.id === idTobeCompleted) {
          return { ...todo, completed: !todo.completed };
        }
        return todo;
      }),
    );
  };

  const filteredTodos = todoArr.filter((todo) => {
    if (filter === "active") return todo.completed === false;
    if (filter === "completed") return todo.completed === true;
    return true;
  });

  return (
    <div>
      <header>React Todo App</header>
      <div className="app-container">
        <TodoInput
          onClick={addTodoToList}
          todo={todo}
          setTodoValue={setTodo}
        ></TodoInput>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <TodoList
          todoArr={filteredTodos}
          deleteTodo={deleteTodoFromList}
          setTodoCompleted={setCompletedTodo}
        ></TodoList>
      </div>
    </div>
  );
}

export default App;
