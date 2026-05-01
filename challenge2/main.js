/*
  1. Implement adding and deleting todo items.
  2. Implement completing todo items (completed items should be moved to the bottom).
*/

function MyApp() {
  const [todoList, setTodoList] = React.useState([]);
  const [currentList, setCurrentList] = React.useState("");

  function handleAddTodo() {
    if (!currentList.trim().length) {
      alert("Please enter a todo item");
    }
    const newTodoList = [
      ...todoList,
      {
        id: Math.random() + Date.now(),
        content: currentList,
        isCompleted: false,
      },
    ];
    setTodoList(newTodoList);
    setCurrentList("");
  }

  function handelDeleteTodo(deleteId) {
    const newTodoList = todoList.filter((todo) => todo.id !== deleteId);
    setTodoList(newTodoList);
  }

  function toggleTodo(toggleTodoId) {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === toggleTodoId) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      }
      return todo;
    });
    sort(newTodoList);
  }

  function sort(newTodoList) {
    const sortedTodoList = newTodoList.sort((o1, o2) => {
      if (o1.isCompleted !== o2.isCompleted) {
        return o1.isCompleted ? 1 : -1;
      }
      return o1.id - o2.id;
    });

    setTodoList(sortedTodoList);
  }

  return (
    <main>
      <h1>React Todo List</h1>
      <input
        type="text"
        placeholder="Add item into as todo"
        value={currentList}
        onChange={(event) => setCurrentList(event.target.value)}
      />
      <button onClick={handleAddTodo}>Add</button>
      <ul>
        {todoList.length > 0 &&
          todoList.map((todo) => (
            <li key={todo.id} className={todo.isCompleted ? "deleted" : ""}>
              <input type="checkbox" onClick={() => toggleTodo(todo.id)} />
              {todo.content}
              <button onClick={() => handelDeleteTodo(todo.id)}>delete</button>
            </li>
          ))}
      </ul>
    </main>
  );
}

const appEl = document.querySelector("#app");
const root = ReactDOM.createRoot(appEl);

root.render(<MyApp />);
