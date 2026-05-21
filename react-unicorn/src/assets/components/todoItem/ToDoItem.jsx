import { memo } from "react";
import '../styles/global.css'
import './ToDoItem.css'

const ToDoItem = memo(function ToDoItem({ todo, onToggle, onDelete }) {
    return (
    <li className="list-group-item d-flex align-items-center gap-2">
      
      <input
        type="checkbox"
        className="form-check-input mt-0 flex-shrink-0"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />

      
      <span
        className={`flex-grow-1 ${todo.done ? 'text-decoration-line-through text-muted' : ''}`}
      >
        {todo.text}
      </span>

      
      <button
        className="btn btn-outline-danger btn-sm"
        onClick={() => onDelete(todo.id)}
      >
        Smazat
      </button>

    </li>
  )
})

export default ToDoItem;