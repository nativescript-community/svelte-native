import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: import.meta.dirname,
  test: {
    name: 'vite-svelte',
    environment: 'node',
    include: ['src/**/*.spec.ts'],
  },
});
