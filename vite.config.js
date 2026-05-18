import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    base: '/testDelete/',
    plugins: [react()],
    server: {
        port: 4000, // Sets the server to run on port 3000
        open: true, // Automatically opens the browser when the server starts
    },
})
