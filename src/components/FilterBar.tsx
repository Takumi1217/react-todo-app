import type { Filter } from "../types";

interface Props {
  currentFilter: Filter;
  onFilterChange: (filter: Filter) => void;
  doneCount: number;
  onClearDone: () => void;
}

/** フィルターの切り替えと一括削除ボタン */
export const FilterBar = ({
  currentFilter,
  onFilterChange,
  doneCount,
  onClearDone,
}: Props) => {
  const filters: Filter[] = ["all", "active", "done"];

  return (
    <div className="filter-row">
      {filters.map((f) => (
        <button
          key={f}
          className={`filter-btn ${currentFilter === f ? "active" : ""}`}
          onClick={() => onFilterChange(f)}
        >
          {f.toUpperCase()}
        </button>
      ))}
      {/* 完了タスクがあれば「一括削除」を表示 */}
      {doneCount > 0 && (
        <button className="clear-btn" onClick={onClearDone}>
          Clear done ({doneCount})
        </button>
      )}
    </div>
  );
};