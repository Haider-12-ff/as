import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env variables from system or .env file
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    // Relative base ensures the app works on GitHub Pages sub-directories
    base: './',
    define: {
      'process.env.API_KEY': JSON.stringify(env.API_KEY || '')
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      emptyOutDir: true,
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
            'vendor-icons': ['lucide-react']
          }
        }
      }
    }
  };
});