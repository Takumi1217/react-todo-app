import { useState } from "react";
import "./App.css";

// フィルター（切り替え）の種類
type Filter = "all" | "active" | "done";

// 1つのタスク（Todo）のデータ構造
interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function App() {
  // --- 状態（State）の管理 ---
  const [todos, setTodos] = useState<Todo[]>([]); // タスクの配列
  const [input, setInput] = useState("");         // 入力中の文字
  const [filter, setFilter] = useState<Filter>("all"); // 現在のフィルター

  // --- 処理（関数） ---

  // 新しいタスクを追加
  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return; // 空白だけなら追加しない

    setTodos([...todos, { id: Date.now(), text: trimmed, done: false }]);
    setInput(""); // 入力欄をリセット
  };

  // タスクの 完了 / 未完了 を切り替える
  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // タスクを削除する
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // 完了したタスクをまとめて消す
  const clearDone = () => {
    setTodos(todos.filter((t) => !t.done));
  };

  // --- 表示用のデータ整理 ---

  // フィルターに合わせて表示するタスクを絞り込む
  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  // タスクの件数を計算
  const doneCount = todos.filter((t) => t.done).length;
  const activeCount = todos.filter((t) => !t.done).length;

  // --- 画面の表示（UI） ---
  return (
    <div className="app">
      <div className="container">
        {/* ヘッダー：タイトルと残り件数 */}
        <header className="header">
          <span className="header-label">MY</span>
          <h1 className="header-title">TASKS</h1>
          <div className="header-stats">
            <span>{activeCount} remaining</span>
          </div>
        </header>

        {/* 入力欄 */}
        <div className="input-row">
          <input
            className="input"
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()} // Enterで追加
          />
          <button className="add-btn" onClick={addTodo}>
            +
          </button>
        </div>

        {/* フィルターの切り替えボタン */}
        <div className="filter-row">
          {(["all", "active", "done"] as Filter[]).map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
          {/* 完了タスクがあれば「一括削除」ボタンを表示 */}
          {doneCount > 0 && (
            <button className="clear-btn" onClick={clearDone}>
              Clear done ({doneCount})
            </button>
          )}
        </div>

        {/* タスク一覧 */}
        <ul className="todo-list">
          {/* タスクがゼロのときのメッセージ */}
          {filtered.length === 0 && (
            <li className="empty">
              {filter === "done"
                ? "No completed tasks yet."
                : "Nothing here. Add something!"}
            </li>
          )}
          {/* タスクを1つずつループして表示 */}
          {filtered.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.done ? "done" : ""}`}>
              {/* チェックボタン */}
              <button
                className="check-btn"
                onClick={() => toggleTodo(todo.id)}
                aria-label="toggle"
              >
                {todo.done ? "✓" : ""}
              </button>
              {/* タスク名 */}
              <span className="todo-text">{todo.text}</span>
              {/* 削除ボタン */}
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
                aria-label="delete"
              >
                ×
              </button>
            </li>
          ))}
        </ul>

        {/* フッター：進行状況（タスクが1つ以上ある時だけ表示） */}
        {todos.length > 0 && (
          <footer className="footer">
            {doneCount}/{todos.length} completed
          </footer>
        )}
      </div>
    </div>
  );
}