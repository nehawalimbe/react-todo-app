type Props = {
  todo: string;
  setTodoValue: (value: string)=> void;
  onClick: () => void;
};
function TodoInput({ todo, setTodoValue, onClick }: Props) {
  return (
    <section className="todo-create-container">
      <label htmlFor="todoInput">Enter todo : </label>
      <input id="todoInput" type="text" value={todo} onChange={(e) => setTodoValue(e.target.value)}/>
      <button onClick={onClick}>Add</button>
    </section>
  );
}

export default TodoInput;
