import Column from './Column.jsx';
import { STATUSES } from '../utils/tasks.js';

// The board makes one Column for each status, and gives each column only its own tasks.
export default function Board({ tasks, onMove, onEdit, onDelete }) {
  return (
    <section className="board">
      {STATUSES.map((status) => (
        <Column
          key={status.id}
          status={status}
          tasks={tasks.filter((task) => task.status === status.id)}
          onMove={onMove}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
