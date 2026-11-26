import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@lifeos/db-adapter': resolve(__dirname, 'src/lib/data-access/adapters/supabase.ts'),
    },
  },
  define: {
    __DATA_ENV__: JSON.stringify('supabase'),
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
