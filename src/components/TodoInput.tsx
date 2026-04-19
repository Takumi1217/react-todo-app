import { useState, type KeyboardEvent } from "react";

interface Props {
  onAdd: (text: string) => void;
}

/** 入力欄：新しいタスクの入力と追加を担当 */
export const TodoInput = ({ onAdd }: Props) => {
  // 入力中の文字列はこのコンポーネントだけで管理（再描画の範囲を抑える）
  const [input, setInput] = useState("");

  const handleAdd = () => {
    onAdd(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="input-row">
      <input
        className="input"
        type="text"
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="add-btn" onClick={handleAdd}>
        +
      </button>
    </div>
  );
};