import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    react()
  ],
  // content: [
  //   "./index.html",
  //   "./src/**/*.{js,ts,jsx,tsx}",
  // ],
  // theme: {
  //   extend: {
  //     colors: {
  //       darkBlue: "var(--dark-blue)",
  //     },
  //     fontFamily: {
  //       raleway: ['Raleway', 'sans-serif']
  //     },
  //   },
  // },
})


