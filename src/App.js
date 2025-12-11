import { useState } from "react";
import './App.css';

function App() {
  const [todos, setTodos] = useState([])
  const [inputvalue, setInputvalue] = useState('')
  const [filter, setFilters] = useState('all')

  const addTodo = () => {
    if (inputvalue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputvalue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputvalue('');
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => todo.id == id ? { ...todo, completed: !todo.completed } : todo))
  }

  const filterTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  })
  return (
    <div className="app">
      <h1>Todo App</h1>
      <div className="add-todo">
        <input
          type="text"
          value={inputvalue}
          onChange={(e) => setInputvalue(e.target.value)}
          placeholder="کار جدید را وارد کنید..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>افزودن</button>
      </div>
      <div className="filters">
        <button
          className={filter === 'all' ? 'all' : ''}
          onClick={() => setFilters('all')}
        >
          همه
          ({todos.length})
        </button>
        <button
          className={filter === 'active' ? 'active' : ''}
          onClick={() => setFilters('active')}
        >
          فعال
          ({todos.filter(t => !t.completed).length})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilters('completed')}
        >
          انجام شده ها
          ({todos.filter(t => t.completed).length})
        </button>
      </div>

      <ul className="todo-list">
        {filterTodos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <span onClick={() => toggleTodo(todo.id)}>
              {todo.completed ? '✅' : '⬜'} {todo.text}
            </span>
            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              حذف
            </button>
          </li>
        ))}

      </ul>

      {filterTodos.length === 0 && (
        <p className="empty-message">
          {filter === 'all'
            ? 'هیچ کاری وجود ندارد. یک کار جدید اضافه کنید!'
            : filter === 'active'
              ? 'هیچ کار فعالی وجود ندارد'
              : 'هیچ کار انجام شده‌ای وجود ندارد'
          }
        </p>
      )}
    </div>
  );
}
export default App;

