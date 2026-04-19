import type { Todo, Filter } from "../types";
import { TodoItem } from "./TodoItem";

interface Props {
  todos: Todo[];
  filter: Filter;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

/** タスク一覧：リストの描画と空状態の表示を担当 */
export const TodoList = ({ todos, filter, onToggle, onDelete }: Props) => {
  // タスクがない時のメッセージ
  if (todos.length === 0) {
    return (
      <ul className="todo-list">
        <li className="empty">
          {filter === "done"
            ? "No completed tasks yet."
            : "Nothing here. Add something!"}
        </li>
      </ul>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};