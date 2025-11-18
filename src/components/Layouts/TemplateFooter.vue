<script setup>
import { useI18n } from '@/composables/useI18n'

// Retrieve translation function and language toggle handler.
const { t, toggleLang } = useI18n()
</script>

<template>
  <footer class="w-full p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-800 text-gray-900 dark:text-gray-100 text-center text-sm">
    {{ t.footer }}
  </footer>
</template>
