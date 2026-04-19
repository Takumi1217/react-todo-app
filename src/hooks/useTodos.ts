import { useState, useMemo, useCallback } from "react";
import type { Todo, Filter } from "../types";

/**
 * Todoアプリのビジネスロジックを管理するカスタムフック
 */
export const useTodos = () => {
  // --- 状態（State） ---
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  // --- 処理（関数） ---

  // タスクを追加（useCallbackで関数の再生成を抑制）
  const addTodo = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev) => [...prev, { id: Date.now(), text: trimmed, done: false }]);
  }, []);

  // 完了・未完了の切り替え
  const toggleTodo = useCallback((id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  // タスクを削除
  const deleteTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // 完了済みタスクを一括削除
  const clearDone = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.done));
  }, []);

  // --- 表示用のデータ整理（useMemoで計算結果をキャッシュ） ---

  // 現在のフィルターに基づいたタスク一覧
  const filteredTodos = useMemo(() => {
    return todos.filter((t) => {
      if (filter === "active") return !t.done;
      if (filter === "done") return t.done;
      return true;
    });
  }, [todos, filter]);

  // 各種統計（完了数、未完了数など）
  const stats = useMemo(() => {
    const doneCount = todos.filter((t) => t.done).length;
    const activeCount = todos.length - doneCount;
    return {
      doneCount,
      activeCount,
      totalCount: todos.length
    };
  }, [todos]);

  return {
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearDone,
    filteredTodos,
    stats,
  };
};