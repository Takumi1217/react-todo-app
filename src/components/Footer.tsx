interface Props {
  doneCount: number;
  totalCount: number;
}

/** フッター：全体に対する進行状況を表示 */
export const Footer = ({ doneCount, totalCount }: Props) => {
  // 1つもタスクがないときは表示しない
  if (totalCount === 0) return null;

  return (
    <footer className="footer">
      {doneCount}/{totalCount} completed
    </footer>
  );
};