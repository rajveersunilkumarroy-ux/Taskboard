import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite is the build tool: it runs the dev server and bundles the app for production.
// The React plugin lets Vite understand JSX.
export default defineConfig({
  plugins: [react()],
});
