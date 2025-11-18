<script setup>
import { ref, computed, onMounted, watchEffect } from 'vue'
import { useI18n } from '@/composables/useI18n'
import searchModal from '@/components/Search/SearchModal.vue'
import searchIcon from '@/assets/search.svg'
import searchIconWhite from '@/assets/search-white.svg'
import moonIcon from '@/assets/moon.svg'
import sunIcon from '@/assets/sun.svg'

// Key used to store the theme in localStorage.
const THEME_KEY = 'app.theme';

// Current theme, loaded from localStorage or defaulting to 'light'.
const currentTheme = ref(localStorage.getItem(THEME_KEY) || 'light');

// Apply the theme after the component is mounted into the DOM.
onMounted(() => {
  applyTheme();
});

// Keep localStorage in sync with the current theme.
// Runs once initially and then every time `currentTheme` changes.
watchEffect(() => {
  localStorage.setItem(THEME_KEY, currentTheme.value);
});

// Add/remove the 'dark' class on <html> element based on the current theme.
function applyTheme() {
  document.documentElement.classList.toggle(
    'dark',
    currentTheme.value === 'dark'
  );
}

// Icon changes depending on the active theme.
const themeIcon = computed(() =>
  currentTheme.value === 'light' ? moonIcon : sunIcon
);

// Toggle the theme when the icon button is clicked.
function toggleTheme() {
  currentTheme.value = currentTheme.value === 'light' ? 'dark' : 'light';

  applyTheme();
}

// Retrieve translation function and language toggle handler.
const { t, toggleLang } = useI18n()

// Search modal.
let showModal = ref(false);
</script>

<template>
  <header class="w-full flex justify-between p-4 mx-auto bg-gray-50 text-gray-900 dark:bg-gray-800 dark:text-white shadow-sm">
    <h1 class="font-medium text-xl">
      <RouterLink to="/">
        {{ t.title }}
      </RouterLink>
    </h1>

    <nav class="flex items-center">
      <button class="flex items-center mr-4" @click="showModal = true">
        <img :src="searchIcon" :alt="t.search" class="w-6 h-6 dark:hidden">
        <img :src="searchIconWhite" :alt="t.search" class="w-6 h-6 hidden dark:block" />
      </button>
      <button class="flex items-center mr-4" @click="toggleTheme">
        <img :src="themeIcon" :alt="t.theme" class="w-6 h-6" />
      </button>
      <button class="flex items-center h-6" @click="toggleLang">
        <span class="align-middle text-lg">
          {{ t.langSwitch }}
        </span>
      </button>
    </nav>
  </header>

  <Teleport to="body">
    <searchModal :show="showModal" @close="showModal = false" />
  </Teleport>
</template>
