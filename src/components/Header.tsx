interface Props {
  activeCount: number;
}

/** ヘッダー：タイトルと残り件数を表示 */
export const Header = ({ activeCount }: Props) => (
  <header className="header">
    <span className="header-label">MY</span>
    <h1 className="header-title">TASKS</h1>
    <div className="header-stats">
      <span>{activeCount} remaining</span>
    </div>
  </header>
);