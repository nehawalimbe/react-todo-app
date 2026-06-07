import type {Todo} from "./../types/Todo";

type Props = {
  todoArr: Todo[];
  deleteTodo: (i: number) => void;
  setTodoCompleted: (i: number) => void;
};
function TodoList({ todoArr, deleteTodo, setTodoCompleted }: Props) {
  return (
    <section className="todo-list-container">
      <ul>
        {todoArr.map((todo, index) => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <input type="checkbox" checked={todo.completed} onChange={()=> setTodoCompleted(todo.id)}/>
            {todo.text}
            <button onClick={()=>deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  ) ;
}

export default TodoList;
