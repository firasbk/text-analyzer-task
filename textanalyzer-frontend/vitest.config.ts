import { defineConfig } from 'vitest/config';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  plugins: [angular()],
  test: {
    environment: 'jsdom',
    // Initialize Angular TestBed and zones
    setupFiles: ['src/test-setup.ts', './vitest.setup.ts'],
    globals: true,
    include: ['src/**/*.spec.ts'],
  },
});
