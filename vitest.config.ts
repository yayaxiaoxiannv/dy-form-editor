import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
  },
  resolve: {
    alias: {
      // 测试时直接指向源码，跳过 dist（dist 不存在时也能正常运行测试）
      '@dy-form/components': path.resolve(
        __dirname,
        'packages/form-components/src/index.ts'
      ),
    },
  },
  css: {
    preprocessorOptions: {
      less: { javascriptEnabled: true },
    },
  },
});
