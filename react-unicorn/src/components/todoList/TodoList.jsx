import { useState, useCallback, useRef } from "react";
import ToDoItem from "../todoItem/ToDoItem";
import '../todoList/TodoList.css'
import '../styles/global.css'


export default function TodoList() {
    const [todos, setTodos] = useState([
    { id: 1, text: "Naučit se React", done: false },
    { id: 2, text: "Naučit se React Hooks", done: false },
    { id: 3, text: "Naučit se React Router", done: false },
    ])
    const [input, setInput] = useState("")
    const inputRef = useRef(null)

    const handleAdd = useCallback(() => {
        if (!input.trim()) return
        setTodos(prev => [...prev, { id: Date.now(), text: input, done: false }])
        setInput("")
        inputRef.current.focus()
    }, [input])

    const handleToggle = useCallback(
        (id) => setTodos(prev => prev.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo)),
        []
    )
    const handleDelete = useCallback(
        (id) => setTodos(prev => prev.filter(todo => todo.id !== id)),
        []
    )

    return (
    <div className="card shadow-sm mx-auto mt-5" style={{ maxWidth: '480px' }}>
      <div className="card-header fw-semibold">
        <h1>TO DO LIST</h1>
      </div>

      <div className="card-body">
        <div className="input-group mb-3">
          <input
            ref={inputRef}
            type="text"
            className="form-control"
            placeholder="Nový úkol..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
          />
          <button
            className="btn btn-primary"
            onClick={handleAdd}
          >
            Přidat
          </button>
        </div>

        <ul className="list-group">
          {todos.map(todo => (
            <ToDoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
          {todos.length === 0 && (
            <li className="list-group-item text-muted text-center">
              Žádné úkoly 🎉
            </li>
          )}
        </ul>
      </div>

      <div className="card-footer text-muted small">
        {todos.filter(t => !t.done).length} zbývá
      </div>
    </div>
  )
}