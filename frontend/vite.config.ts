import { defineConfig } from 'vite';

// in sviluppo le chiamate a /api vanno al server Python sulla porta 8000
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
});
