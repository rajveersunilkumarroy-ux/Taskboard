// Search box and dropdowns. The values live in App's state,
// so this component only shows them and reports changes.
export default function Toolbar({
  searchText,
  onSearchChange,
  priorityFilter,
  onPriorityChange,
  sortBy,
  onSortChange,
}) {
  return (
    <div className="toolbar">
      <div className="search-wrap">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          className="search"
          type="search"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
      </div>

      <select value={priorityFilter} onChange={(e) => onPriorityChange(e.target.value)} aria-label="Filter by priority">
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <select value={sortBy} onChange={(e) => onSortChange(e.target.value)} aria-label="Sort tasks">
        <option value="newest">Newest first</option>
        <option value="priority">Priority</option>
        <option value="dueDate">Due date</option>
      </select>
    </div>
  );
}
