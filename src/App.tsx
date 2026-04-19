import { useTodos } from "./hooks/useTodos";
import { Header } from "./components/Header";
import { TodoInput } from "./components/TodoInput";
import { FilterBar } from "./components/FilterBar";
import { TodoList } from "./components/TodoList";
import { Footer } from "./components/Footer";
import "./App.css";

/**
 * メインのアプリケーションコンポーネント
 * 各パーツを組み合わせて画面を構成する
 */
export default function App() {
  // カスタムフックからロジックを抽出
  const {
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearDone,
    filteredTodos,
    stats,
  } = useTodos();

  return (
    <div className="app">
      <div className="container">
        {/* ヘッダー */}
        <Header activeCount={stats.activeCount} />

        {/* 入力エリア */}
        <TodoInput onAdd={addTodo} />

        {/* 操作エリア */}
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          doneCount={stats.doneCount}
          onClearDone={clearDone}
        />

        {/* リストエリア */}
        <TodoList
          todos={filteredTodos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {/* 進行状況表示 */}
        <Footer
          doneCount={stats.doneCount}
          totalCount={stats.totalCount}
        />
      </div>
    </div>
  );
}