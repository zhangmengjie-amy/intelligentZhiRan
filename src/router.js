import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import Voice from './pages/Voice.vue'
import Contact from './pages/Contact.vue'
import Video from './pages/Video.vue'
import Custom from './pages/Custom.vue'

const routes = [
    {
    path: '/',
    component: Home // 直接渲染 Home 组件
  },
    {
    path: '/home',
    component: Home
  },
    {
    path: '/voice',
    component: Voice
  },
  {
    path: '/video',
    component: Video
  },
    {
    path: '/custom',
    component: Custom
  },
  {
    path: '/contact',
    component: Contact
  },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})