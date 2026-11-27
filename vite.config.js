import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: Replace the value below with your GitHub repository name
// Example: if your repository is https://github.com/username/portfolio,
// set base to '/portfolio/'. For a username.github.io repository, use '/'.
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/'
})
