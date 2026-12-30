import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import Toolbar from './components/Toolbar.jsx';
import Stats from './components/Stats.jsx';
import Board from './components/Board.jsx';
import Toast from './components/Toast.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { STATUSES, createTask, filterTasks, sampleTasks, sortTasks } from './utils/tasks.js';
import './App.css';

// App is the parent of everything. It OWNS the data (state) and the functions that change it.
// Children get the data through props and call these functions when the user does something.
// This is called "lifting state up": the state lives in the closest common parent.
export default function App() {
  // Saved in localStorage, so it survives a page refresh.
  const [tasks, setTasks] = useLocalStorage('taskboard-tasks', sampleTasks);
  const [theme, setTheme] = useLocalStorage('taskboard-theme', 'light');

  // Normal state: forgotten on refresh, which is fine for these.
  const [searchText, setSearchText] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [editingTask, setEditingTask] = useState(null); // the task being edited, or null
  const [toast, setToast] = useState(null); // the small message at the bottom, or null

  // Side effect: put the theme on the <html> tag so the CSS can switch colours.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Shows a toast. A new id each time makes React treat it as a new toast,
  // so its slide-in animation and its timer start again.
  function showToast(message, type = 'info') {
    setToast({ id: Date.now(), message, type });
  }

  // useCallback keeps the SAME function between renders.
  // Toast's useEffect depends on onClose, so a new function every render would restart its timer.
  const closeToast = useCallback(() => setToast(null), []);

  // ---------- Functions that change the tasks ----------
  // We never change the old array. We always make a new one (immutability),
  // because React compares old and new state to decide what to re-render.

  function addTask(formValues) {
    setTasks((prev) => [createTask(formValues), ...prev]);
    showToast('Task added', 'success');
  }

  function updateTask(id, formValues) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...formValues, title: formValues.title.trim(), description: formValues.description.trim() }
          : task
      )
    );
    setEditingTask(null);
    showToast('Changes saved', 'success');
  }

  // TaskCard asks "are you sure?" and plays its exit animation first, then calls this.
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask?.id === id) setEditingTask(null);
    showToast('Task deleted', 'danger');
  }

  function moveTask(id, newStatus) {
    const task = tasks.find((t) => t.id === id);
    if (!task || task.status === newStatus) return; // dropped on its own column: nothing to do
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t)));
    const label = STATUSES.find((s) => s.id === newStatus).label;
    showToast(newStatus === 'done' ? 'Nice work! Task completed 🎉' : `Moved to ${label}`, newStatus === 'done' ? 'success' : 'info');
  }

  function clearDone() {
    const doneCount = tasks.filter((t) => t.status === 'done').length;
    if (doneCount === 0) return;
    if (!window.confirm(`Remove ${doneCount} finished task(s)?`)) return;
    setTasks((prev) => prev.filter((t) => t.status !== 'done'));
    showToast(`Cleared ${doneCount} finished task(s)`, 'info');
  }

  function startEdit(task) {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' }); // bring the form into view
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  // Derived data: worked out from state on every render, not stored in state.
  const visibleTasks = sortTasks(filterTasks(tasks, searchText, priorityFilter), sortBy);

  return (
    <div className="app">
      {/* Soft coloured shapes that float slowly behind the page. Only decoration. */}
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="container">
        <section className="top-row">
          <TaskForm
            editingTask={editingTask}
            onAdd={addTask}
            onUpdate={updateTask}
            onCancelEdit={() => setEditingTask(null)}
          />
          <Stats tasks={tasks} onClearDone={clearDone} />
        </section>

        <Toolbar
          searchText={searchText}
          onSearchChange={setSearchText}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        <Board tasks={visibleTasks} onMove={moveTask} onEdit={startEdit} onDelete={deleteTask} />
      </main>

      <footer className="footer">Built with React, Vite and plain CSS. Your tasks are saved in this browser.</footer>

      {/* key={toast.id} makes React create a fresh Toast for every new message */}
      {toast && <Toast key={toast.id} message={toast.message} type={toast.type} onClose={closeToast} />}
    </div>
  );
}
