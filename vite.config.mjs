import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// app.js 用字符串 template，必须使用「完整版 Vue」（含模板编译器）。
// Vite 默认解析到 vue.runtime.esm-bundler.js（运行时版，不含编译器），
// 字符串模板无法编译 → 页面空白。这里把 'vue' 精确指向完整版。
// 用正则 ^vue$ 精确匹配，避免前缀匹配把 vue/xxx 也替换掉导致循环依赖。
export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^vue$/,
        replacement: fileURLToPath(new URL('./node_modules/vue/dist/vue.esm-bundler.js', import.meta.url))
      }
    ]
  },
  server: {
    host: '0.0.0.0',
    port: 5173
  }
})
