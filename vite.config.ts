import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue()],
    server: {
        host: true, // Needed for Docker
        port: 5175,
        watch: {
            usePolling: true
        }
    }
})
