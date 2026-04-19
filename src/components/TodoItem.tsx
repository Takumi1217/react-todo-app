import type { Todo } from "../types";

interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

/** 1つのタスクの表示と操作（チェック・削除） */
export const TodoItem = ({ todo, onToggle, onDelete }: Props) => (
  <li className={`todo-item ${todo.done ? "done" : ""}`}>
    <button
      className="check-btn"
      onClick={() => onToggle(todo.id)}
      aria-label="toggle"
    >
      {todo.done ? "✓" : ""}
    </button>
    <span className="todo-text">{todo.text}</span>
    <button
      className="delete-btn"
      onClick={() => onDelete(todo.id)}
      aria-label="delete"
    >
      ×
    </button>
  </li>
);