import { useEffect, useState } from 'react';
import { PRIORITIES } from '../utils/tasks.js';

const EMPTY_FORM = { title: '', description: '', priority: 'medium', dueDate: '' };

// One form for both jobs: adding a new task and editing an existing one.
// If editingTask is null we are adding. If it holds a task we are editing it.
export default function TaskForm({ editingTask, onAdd, onUpdate, onCancelEdit }) {
  // Controlled inputs: the input shows what is in state, and typing updates state.
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [errorCount, setErrorCount] = useState(0); // used as a key so the shake replays each time

  // When the user clicks "Edit" on a card, editingTask changes.
  // This effect copies that task's values into the form.
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [editingTask]);

  // One change handler for every input, using the input's "name" attribute.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === 'title' && value.trim() !== '') setError('');
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page

    // Validation
    if (form.title.trim() === '') {
      setError('Please give the task a title.');
      setErrorCount((c) => c + 1);
      return;
    }
    if (form.title.trim().length > 60) {
      setError('Keep the title under 60 characters.');
      setErrorCount((c) => c + 1);
      return;
    }

    if (editingTask) {
      onUpdate(editingTask.id, form);
    } else {
      onAdd(form);
      setForm(EMPTY_FORM); // clear the form after adding
    }
  }

  const isEditing = editingTask !== null;

  return (
    <form className={`card task-form ${isEditing ? 'is-editing' : ''}`} onSubmit={handleSubmit} noValidate>
      <div className="card-title">
        <span className="card-icon">{isEditing ? '✏️' : '✨'}</span>
        <h2>{isEditing ? 'Edit task' : 'Add a task'}</h2>
      </div>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        placeholder="e.g. Revise JavaScript arrays"
        value={form.title}
        onChange={handleChange}
        maxLength={80}
        aria-invalid={error !== ''}
      />
      {/* A new key remounts the message, so its shake animation plays again */}
      {error && (
        <p key={errorCount} className="form-error" role="alert">
          {error}
        </p>
      )}

      <label htmlFor="description">Description (optional)</label>
      <textarea
        id="description"
        name="description"
        rows={2}
        placeholder="Any notes"
        value={form.description}
        onChange={handleChange}
      />

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p[0].toUpperCase() + p.slice(1)}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label htmlFor="dueDate">Due date</label>
          <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save changes' : '+ Add task'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
