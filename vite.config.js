import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: '/index.html',
        about: '/about.html',
        applications: '/applications.html',
        technologies: '/technologies.html',
        case_studies: '/case-studies.html',
        future: '/future.html',
        contact: '/contact.html'
      }
    }
  }
})
