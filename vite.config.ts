import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'VuetifyLordicons',
      fileName: 'vuetify-lordicons',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['vue', 'vuetify', 'lord-icon-element', 'lottie-web'],
      output: {
        preserveModules: false,
        globals: {
          vue: 'Vue',
          vuetify: 'Vuetify',
        },
      },
    },
    sourcemap: true,
    minify: 'terser',
    terserOptions: { format: { comments: false } },
  },
})
