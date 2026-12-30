import { useState } from 'react';
import TaskCard from './TaskCard.jsx';

// One column of the board. It also accepts dropped cards (HTML5 drag and drop).
export default function Column({ status, tasks, onMove, onEdit, onDelete }) {
  // Local UI state: only this column needs to know if a card is hovering over it.
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(event) {
    event.preventDefault(); // needed, otherwise the browser does not allow a drop here
    setIsDragOver(true);
  }

  function handleDrop(event) {
    event.preventDefault();
    const taskId = event.dataTransfer.getData('text/plain'); // set in TaskCard on drag start
    if (taskId) onMove(taskId, status.id);
    setIsDragOver(false);
  }

  return (
    <div
      className={`column column-${status.id} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h3>{status.label}</h3>
        <span className="count">{tasks.length}</span>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="empty">
            <span className="empty-icon" aria-hidden="true">{status.id === 'done' ? '🏁' : status.id === 'inprogress' ? '⚡' : '📝'}</span>
            <p>No tasks here. Drag one in or add a new task.</p>
          </div>
        ) : (
          tasks.map((task, index) => (
            // key helps React know which card is which when the list changes.
            // index is only used to delay each card's entry animation a little.
            <TaskCard key={task.id} task={task} index={index} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
          ))
        )}
      </div>
    </div>
  );
}
