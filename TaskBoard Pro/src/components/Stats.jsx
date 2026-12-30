import { isOverdue } from '../utils/tasks.js';

// key={number} on each number: when the number changes, React makes a new <span>,
// so the CSS "pop" animation plays again.

// Shows counts and a progress bar. Everything here is calculated from the tasks prop.
export default function Stats({ tasks, onClearDone }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'done').length;
  const inProgress = tasks.filter((t) => t.status === 'inprogress').length;
  const overdue = tasks.filter(isOverdue).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <aside className="card stats">
      <div className="card-title">
        <span className="card-icon">📊</span>
        <h2>Your progress</h2>
      </div>

      <div className="stat-grid">
        <div className="stat">
          <span key={total} className="stat-number">{total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat">
          <span key={inProgress} className="stat-number">{inProgress}</span>
          <span className="stat-label">In progress</span>
        </div>
        <div className="stat">
          <span key={done} className="stat-number">{done}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className={`stat ${overdue > 0 ? 'stat-alert' : ''}`}>
          <span key={overdue} className="stat-number">{overdue}</span>
          <span className="stat-label">Overdue</span>
        </div>
      </div>

      <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className={`progress-fill ${percent === 100 ? 'complete' : ''}`} style={{ width: `${percent}%` }} />
      </div>
      <p className="progress-text">
        {percent === 100 && total > 0 ? 'All done! 🎉' : `${percent}% complete`}
      </p>

      <button className="btn btn-ghost btn-small" onClick={onClearDone} disabled={done === 0}>
        Clear finished tasks
      </button>
    </aside>
  );
}
