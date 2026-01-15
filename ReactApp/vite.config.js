import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 自定义插件：移除 type="module" 属性，添加 defer
    {
      name: 'remove-module-type',
      transformIndexHtml(html) {
        return html
          .replace(/type="module"\s*/g, '')
          .replace(/crossorigin\s*/g, '')
          .replace(/<script\s+src="/g, '<script defer src="')
      }
    }
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: './',
  build: {
    // 禁用代码分割，确保所有代码打包到一个文件
    cssCodeSplit: false,
    rollupOptions: {
      onwarn(warning, warn) {
        // 忽略 import.meta 相关的警告
        if (warning.code === 'EMPTY_IMPORT_META') return
        warn(warning)
      },
      output: {
        // 使用传统格式，避免 ES modules 在 file:// 协议下的 CORS 问题
        format: 'iife',
        name: 'app',
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: 'assets/[name].[ext]',
        // 禁用代码分割
        manualChunks: undefined,
        inlineDynamicImports: true
      }
    },
    // 目标为传统浏览器，避免使用 ES modules
    target: 'es2015',
    // 内联所有小资源
    assetsInlineLimit: 100000
  }
})
