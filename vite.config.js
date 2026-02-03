import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve, dirname} from 'path';
import { fileURLToPath } from 'url';

export default defineConfig({
  plugins: [react(),
    tailwindcss()
  ],
  resolve: {
    alias: {
      '#components': resolve(dirname(fileURLToPath(import.meta.url)), 'src/components'),
      '#constants': resolve(dirname(fileURLToPath(import.meta.url)), 'src/constants'),
      '#hoc': resolve(dirname(fileURLToPath(import.meta.url)), 'src/hoc'),
      '#windows': resolve(dirname(fileURLToPath(import.meta.url)), 'src/windows'),
      '#store': resolve(dirname(fileURLToPath(import.meta.url)), 'src/store'),
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gsap': ['gsap', '@gsap/react'],
          'ui-vendor': ['lucide-react', 'react-tooltip', 'clsx'],
          'utils-vendor': ['dayjs', 'immer', 'zustand'],
          'pdf-vendor': ['react-pdf'],
        }
      }
    }
  }
});