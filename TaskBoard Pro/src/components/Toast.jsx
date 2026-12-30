import { useEffect } from 'react';

// A small message that slides in at the bottom and hides itself after 2.5 seconds.
export default function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 2500);
    // Cleanup: if this toast is removed early (for example a new toast replaces it),
    // cancel the old timer so it does not close the new one.
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = { success: '✓', danger: '✕', info: 'i' };

  return (
    <div className={`toast toast-${type}`} role="status">
      <span className="toast-icon">{icons[type]}</span>
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="Close message">
        ×
      </button>
      {/* this bar shrinks over 2.5 seconds, a CSS animation */}
      <span className="toast-timer" />
    </div>
  );
}
