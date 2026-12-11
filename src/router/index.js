import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Academics from '../pages/Academics.vue'
import Admissions from '../pages/Admissions.vue'
import Gallery from '../pages/Gallery.vue'
import News from '../pages/News.vue'
import NewsStory from '../pages/NewsStory.vue'
import Alumni from '../pages/Alumni.vue'
import Contact from '../pages/Contact.vue'
import { pages, SITE_URL, SITE_NAME } from '../seo/pages'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: pages['/']
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: pages['/about']
  },
  {
    path: '/academics',
    name: 'Academics',
    component: Academics,
    meta: pages['/academics']
  },
  {
    path: '/admissions',
    name: 'Admissions',
    component: Admissions,
    meta: pages['/admissions']
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: Gallery,
    meta: pages['/gallery']
  },
  {
    path: '/news',
    name: 'News',
    component: News,
    meta: pages['/news']
  },
  {
    path: '/news/:slug',
    name: 'NewsStory',
    component: NewsStory,
    meta: {
      title: `News | ${SITE_NAME}`,
      description: `News from ${SITE_NAME}.`
    }
  },
  {
    path: '/alumni',
    name: 'Alumni',
    component: Alumni,
    meta: pages['/alumni']
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact,
    meta: pages['/contact']
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// Update the title, description and page address on every page change
const setMeta = (selector, attr, value) => {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

router.beforeEach((to) => {
  document.title = to.meta.title || SITE_NAME
  setMeta('meta[name="description"]', 'content', to.meta.description || '')
  const url = SITE_URL + (to.path === '/' ? '/' : to.path.replace(/\/$/, ''))
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[property="og:url"]', 'content', url)
})

export default router
