// Plain JavaScript helpers. No React here, so these are easy to read and test.

// The three columns of the board, in order.
export const STATUSES = [
  { id: 'todo', label: 'To do' },
  { id: 'inprogress', label: 'In progress' },
  { id: 'done', label: 'Done' },
];

export const PRIORITIES = ['high', 'medium', 'low'];

// Makes a new task object from the form values.
export function createTask({ title, description, priority, dueDate }) {
  return {
    id: crypto.randomUUID(), // unique id, used as the React "key"
    title: title.trim(),
    description: description.trim(),
    priority,
    dueDate, // "YYYY-MM-DD" string, or "" if not set
    status: 'todo',
    createdAt: Date.now(),
  };
}

// Today's date as "YYYY-MM-DD" in the user's local time.
export function todayString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// A task is overdue if it has a due date before today and is not done yet.
// "YYYY-MM-DD" strings can be compared directly, like words in a dictionary.
export function isOverdue(task) {
  return task.status !== 'done' && task.dueDate !== '' && task.dueDate < todayString();
}

// Shows "2026-12-30" as "30 Dec 2026".
export function formatDate(dateString) {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Keeps only the tasks that match the search text and the priority filter.
export function filterTasks(tasks, searchText, priorityFilter) {
  const search = searchText.trim().toLowerCase();
  return tasks.filter((task) => {
    const matchesSearch =
      search === '' ||
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search);
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });
}

// Sorts a copy of the list (never change the original array in React state).
export function sortTasks(tasks, sortBy) {
  const order = { high: 0, medium: 1, low: 2 };
  const copy = [...tasks];
  if (sortBy === 'priority') {
    copy.sort((a, b) => order[a.priority] - order[b.priority]);
  } else if (sortBy === 'dueDate') {
    // Tasks without a due date go to the end.
    copy.sort((a, b) => (a.dueDate || '9999-12-31').localeCompare(b.dueDate || '9999-12-31'));
  } else {
    copy.sort((a, b) => b.createdAt - a.createdAt); // newest first
  }
  return copy;
}

// A few tasks so the board is not empty the first time the app opens.
export function sampleTasks() {
  const base = Date.now();
  const offset = (days) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  };
  return [
    { id: 's1', title: 'Revise CSS Flexbox', description: 'justify-content, align-items, flex-wrap', priority: 'high', dueDate: offset(1), status: 'todo', createdAt: base - 1000 },
    { id: 's2', title: 'Practice 5 array questions', description: 'Two pointers and sliding window', priority: 'medium', dueDate: offset(3), status: 'todo', createdAt: base - 2000 },
    { id: 's3', title: 'Build React form', description: 'Controlled inputs with useState', priority: 'medium', dueDate: offset(-1), status: 'inprogress', createdAt: base - 3000 },
    { id: 's4', title: 'Update CV', description: 'Add the TaskBoard project', priority: 'low', dueDate: '', status: 'inprogress', createdAt: base - 4000 },
    { id: 's5', title: 'Learn JavaScript promises', description: 'then, catch, async and await', priority: 'low', dueDate: offset(-2), status: 'done', createdAt: base - 5000 },
  ];
}
