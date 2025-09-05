import { defineConfig, loadEnv } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig(({ command, mode }) => {
  const useAngularPlugin = command !== 'serve';
  const env = loadEnv(mode, process.cwd(), '');
  const target = env.BACKEND_URL || env.VITE_API_BASE_URL || 'http://localhost:8080';
  return {
    plugins: [useAngularPlugin ? angular() : null].filter(Boolean),
    server: {
      port: 4200,
      proxy: target
        ? {
            '/api': {
              target,
              changeOrigin: true,
              secure: false,
            },
          }
        : undefined,
    },
  };
});
