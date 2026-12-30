// A simple "presentational" component: it only shows things and passes clicks up.
// Props: theme ("light" or "dark") and onToggleTheme (a function from App).
export default function Header({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <span className="logo" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <div>
            <h1>
              TaskBoard <span className="brand-pro">Pro</span>
            </h1>
            <p className="tagline">Plan it. Do it. Done.</p>
          </div>
        </div>

        {/* A switch: the knob slides with a CSS transition when the theme changes */}
        <button
          className={`theme-switch ${isDark ? 'is-dark' : ''}`}
          onClick={onToggleTheme}
          role="switch"
          aria-checked={isDark}
          aria-label="Dark mode"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="switch-icon sun">☀️</span>
          <span className="switch-icon moon">🌙</span>
          <span className="switch-knob" />
        </button>
      </div>
    </header>
  );
}
