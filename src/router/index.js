import { createRouter, createWebHistory } from 'vue-router'

// Lazy-loaded components.
import MainLayout from '@/views/Main.vue'
import ItemsList from '@/components/Items/ItemsList.vue'
import ItemsDetail from '@/components/Items/ItemsDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior(to, from, saved) {
      // When returning, keep the position;
      // Otherwise, scroll to the top (e.g., when opening a detail view).
      return saved ?? { top: 0 }
  },
  routes: [
    // Redirect root on default language.
    {
      path: '/',
      redirect: '/en'
    },
    // Main layout handler.
    {
      path: '/:lang(en|sk)',
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: ItemsList
        },
        {
          path: 'items/:slug',
          name: 'item',
          component: ItemsDetail,
          props: true
        },
      ],
    },
    // Fallback.
    {
      path: '/:pathMatch(.*)*',
      redirect: (to) => {
        // Find language in previous valid route
        const fromLang = to.redirectedFrom?.params?.lang

        // Return language if it's known.
        if (fromLang === 'sk' || fromLang === 'en') {
          return `/${fromLang}`
        }

        // Fallback otherwise.
        return '/en'
      },
    },
  ],
})

export default router
