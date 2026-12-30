import { useEffect, useState } from 'react';

// A custom hook: works like useState, but also saves the value in localStorage.
// So the data is still there after you refresh the page or close the browser.
//
// Usage:  const [tasks, setTasks] = useLocalStorage('taskboard-tasks', []);
export function useLocalStorage(key, initialValue) {
  // 1. First render: try to read the saved value. The function runs only once.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved); // text -> JavaScript value
    } catch {
      // Saved data was broken or localStorage is blocked. Fall back to the default.
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  // 2. Every time the value changes, save it again.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value)); // JavaScript value -> text
    } catch {
      // Storage full or blocked: the app still works, it just won't remember.
    }
  }, [key, value]);

  return [value, setValue];
}
