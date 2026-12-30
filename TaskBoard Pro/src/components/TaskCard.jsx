import { useState } from 'react';
import { STATUSES, formatDate, isOverdue } from '../utils/tasks.js';

// One task. Shows the details and has buttons to move, edit and delete.
export default function TaskCard({ task, index, onMove, onEdit, onDelete }) {
  // Local UI state, only for animations
  const [isDragging, setIsDragging] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  const overdue = isOverdue(task);

  // Where is this task now, and which columns are before and after it?
  const position = STATUSES.findIndex((s) => s.id === task.status);
  const previous = STATUSES[position - 1]; // undefined if it is in the first column
  const next = STATUSES[position + 1]; // undefined if it is in the last column

  function handleDragStart(event) {
    // Remember which task is being dragged. Column reads this on drop.
    event.dataTransfer.setData('text/plain', task.id);
    event.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  }

  function handleDelete() {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setIsLeaving(true); // starts the CSS exit animation
  }

  // When the exit animation ends, really remove the task.
  function handleAnimationEnd(event) {
    if (isLeaving && event.animationName === 'card-out') onDelete(task.id);
  }

  const classes = [
    'task-card',
    `priority-${task.priority}`,
    task.status === 'done' ? 'is-done' : '',
    isDragging ? 'is-dragging' : '',
    isLeaving ? 'is-leaving' : '',
  ].join(' ');

  return (
    <article
      className={classes}
      style={{ '--i': index }} // CSS reads this to delay the entry animation
      draggable={!isLeaving}
      onDragStart={handleDragStart}
      onDragEnd={() => setIsDragging(false)}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className="task-top">
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
        {overdue && <span className="badge badge-overdue">Overdue</span>}
        {task.status === 'done' && (
          <span className="done-check" aria-label="Completed">
            ✓
          </span>
        )}
      </div>

      <h4 className="task-title">{task.title}</h4>
      {task.description && <p className="task-desc">{task.description}</p>}
      {task.dueDate && <p className={`task-date ${overdue ? 'late' : ''}`}>📅 {formatDate(task.dueDate)}</p>}

      <div className="task-actions">
        {previous && (
          <button className="icon-btn" onClick={() => onMove(task.id, previous.id)} title={`Move to ${previous.label}`}>
            ←
          </button>
        )}
        {next && (
          <button className="icon-btn" onClick={() => onMove(task.id, next.id)} title={`Move to ${next.label}`}>
            →
          </button>
        )}
        <span className="spacer" />
        <button className="icon-btn" onClick={() => onEdit(task)} title="Edit task">
          ✏️
        </button>
        <button className="icon-btn danger" onClick={handleDelete} title="Delete task">
          🗑️
        </button>
      </div>
    </article>
  );
}
