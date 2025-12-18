/*
 * @Author: bobo 18077592212@163.com
 * @Date: 2025-12-18 14:24:18
 * @LastEditors: bobo 18077592212@163.com
 * @LastEditTime: 2025-12-18 19:14:16
 * @FilePath: /antd-pro-vue3/packages/form/vite.config.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';
import { configDefaults } from 'vitest/config';

export default defineConfig({
  plugins: [
    vue(),
    dts({
      insertTypesEntry: true,
      cleanVueFileName: true,
      outputDir: 'dist/types'
    })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
      'antd-pro-schema-form': resolve(__dirname, './src/index.ts')
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, './src/index.ts'),
      name: 'AntdProSchemaForm',
      fileName: (format) => `antd-pro-schema-form.${format}.js`,
      formats: ['es', 'cjs', 'umd']
    },
    rollupOptions: {
      external: ['vue', 'element-plus'],
      output: {
        globals: {
          vue: 'Vue',
          'element-plus': 'ElementPlus'
        }
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    deps: {
      inline: ['element-plus']
    },
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{vue,ts,tsx}'],
      exclude: ['node_modules', 'dist', '**/*.d.ts']
    },
    exclude: [...configDefaults.exclude, 'e2e/*'],
    testTimeout: 10000
  }
});