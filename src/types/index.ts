/** フィルターの種類 */
export type Filter = "all" | "active" | "done";

/** 1つのタスクのデータ構造 */
export interface Todo {
  id: number;
  text: string;
  done: boolean;
}