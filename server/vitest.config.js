import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    testTimeout: 30000,
    hookTimeout: 120000, // first run may download the in-memory mongo binary
    env: { NODE_ENV: 'test' },
  },
})
