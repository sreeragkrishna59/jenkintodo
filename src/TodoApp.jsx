import { useRef, useState } from 'react'

export default function TodoApp() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])
  const nextId = useRef(1)

  const addTodo = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTodos([...todos, { id: nextId.current++, text: value, done: false }])
    setText('')
  }

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))

  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id))

  return (
    <div>
      <h1 style={{color:"red"}}>Todo App</h1>
<h1>Hello alllllllllll.........................</h1>
      <form onSubmit={addTodo}>
        <input
          placeholder="Add a todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {todos.length === 0 ? (
        <p>No todos yet</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <label style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                {todo.text}
              </label>
              <button
                aria-label={`Delete ${todo.text}`}
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
