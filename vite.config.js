import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/reactjs-nasa/', // served from https://nasrm.github.io/reactjs-nasa/
  plugins: [react()],
})
