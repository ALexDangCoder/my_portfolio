import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the build works under github.io/my_portfolio/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'build' },
});
