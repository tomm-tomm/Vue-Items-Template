/* NOTE: Consider extracting this into a dedicated i18n plugin for better reuse. */
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import en from '@/locales/en.json'
import sk from '@/locales/sk.json'

// All available locale dictionaries.
const texts = { en, sk }

// Currently active language code.
const currentLang = ref('en')

// Reactive dictionary for the active language.
const t = computed(() => texts[currentLang.value] || {})

export function useI18n() {
  const route = useRoute()
  const router = useRouter()

  // Sync currentLang with the :lang route param whenever it changes.
  watch(
    () => route.params.lang,
    (newLang) => {
      if (newLang === 'sk' || newLang === 'en') {
        currentLang.value = newLang

        // Also update the <html lang="..."> attribute for accessibility/SEO.
        document.documentElement.lang = newLang
      }
    },
    { immediate: true } // Runs immediately on load.
  )

  // Toggle between 'en' and 'sk' and update both URL and document language.
  function toggleLang() {
    const newLang = currentLang.value === 'en' ? 'sk' : 'en'
    currentLang.value = newLang
    document.documentElement.lang = newLang

    // Push a new route with the updated :lang param while preserving others.
    router.push({
      name: route.name,
      params: { ...route.params, lang: newLang },
      query: route.query,
    })
  }

  return { t, toggleLang, currentLang }
}
