import { Check, Trash2 } from "lucide-react";

export default function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <span onClick={() => toggleTodo(todo.id)} className="todo-text">
        {todo.text}
      </span>

      <div className="actions">
        <button className="check-btn" onClick={() => toggleTodo(todo.id)}>
          <Check size={18} />
        </button>

        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
