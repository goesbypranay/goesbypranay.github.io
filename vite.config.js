import { defineConfig } from 'vite';
import { createBlogPages } from './scripts/blog.mjs';

export default defineConfig(() => ({
  build: {
    rollupOptions: {
      input: ['index.html', 'about.html', ...createBlogPages()],
    },
  },
}));
