import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
const dirname = import.meta.dirname;

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      tsconfigPath: path.resolve(dirname, 'tsconfig.lib.json'),
      include: ['src'],
      exclude: ['src/**/*.stories.*', 'src/**/*.test.*'],
    }),
  ],
  build: {
    // Keep the browser targets of the 1.1 library release.
    target: ['chrome107', 'edge107', 'firefox104', 'safari16'],
    lib: {
      entry: path.resolve(dirname, 'src/index.ts'),
      name: 'MyDesignSystem',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rolldownOptions: {
      // Do NOT bundle React — the consumer project provides it
      external: (id) => /^(react|react-dom|react\/jsx-runtime|@emotion\/(react|styled)|@mui\/(material|icons-material|system))(\/|$)/.test(id),
    },
    cssCodeSplit: false,
  },
  test: {
    projects: [{
      extends: true,
      plugins: [
        storybookTest({
          configDir: path.join(dirname, '.storybook')
        })],
      test: {
        name: 'storybook',
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({}),
          instances: [{
            browser: 'chromium'
          }]
        }
      }
    }]
  }
});
