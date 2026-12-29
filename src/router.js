import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import Projects from './views/Projects.vue'
import Project from './views/Project.vue'
import About from './views/About.vue'
import Export from './views/Export.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/projects',
    name: 'Projects',
    component: Projects
  },
  {
    path: '/projects/:slug',
    name: 'Project',
    component: Project
  },
  {
    path: '/a-propos',
    name: 'About',
    component: About
  },
  {
    path: '/export',
    name: 'Export',
    component: Export
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
