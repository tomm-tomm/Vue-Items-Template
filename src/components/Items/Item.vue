<script setup>
import { computed } from 'vue'
import { useI18n } from '@/composables/useI18n'
import categories from '@/data/categories.json'

// Retrieve language toggle handler, and the currently active language.
const { toggleLang, currentLang } = useI18n()

// Props received from the parent component.
const props = defineProps ({
  id: Number,
  name: String,
  categoryId: Number,
  description: String
})

// Find the matching category object based on the received categoryId prop.
const category = computed(() => {
  return categories.find(c => Number(c.id) === props.categoryId )
})

// Resolve the localized category name using the current language.
// Returns an empty string if no category exists or the translation is missing.
const catName = computed(() => {
  if (!category.value) return ''

  return category.value.name[currentLang.value] || ''
})
</script>

<template>
  <div class="flex flex-col sm:flex-row items-start gap-4 max-w-5xl space-y-6 mb-8">
    <img class="w-[200px] h-[150px] object-cover shrink-0" src="https://placehold.co/200x150/cccccc/888888.png" alt="Image placeholder">
    <div class="flex-1">
      <div class="w-fit px-2 py-1 bg-green-600 hover:bg-green-700 text-white dark:text-gray-900 text-xs font-medium rounded">
        {{ catName }}
      </div>
      <div class="mt-3 font-medium text-lg">
        <RouterLink
          :to="{
            name: 'item',
            params: {
              lang: currentLang,
              slug: id
            }
          }"
          class="hover:underline"
        >
          {{ name }}
        </RouterLink>
      </div>
      <div class="mt-2">
        {{ description }}
      </div>
    </div>
  </div>
</template>
